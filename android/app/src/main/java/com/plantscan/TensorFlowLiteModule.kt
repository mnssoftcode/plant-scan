package com.plantscan

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.Log
import com.facebook.react.bridge.*
import org.tensorflow.lite.DataType
import org.tensorflow.lite.Interpreter
import org.tensorflow.lite.support.common.FileUtil
import org.tensorflow.lite.support.image.ImageProcessor
import org.tensorflow.lite.support.image.TensorImage
import org.tensorflow.lite.support.image.ops.ResizeOp
import org.tensorflow.lite.support.common.ops.NormalizeOp
import org.tensorflow.lite.support.tensorbuffer.TensorBuffer
import java.io.FileInputStream
import java.io.IOException
import java.nio.MappedByteBuffer
import java.nio.channels.FileChannel
import android.content.res.AssetFileDescriptor

class TensorFlowLiteModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
    private var tfliteInterpreter: Interpreter? = null
    private var labels: List<String>? = null
    private val TAG = "TensorFlowLiteModule"

    init {
        try {
            Log.d(TAG, "Initializing TensorFlow Lite module")
            // Load the TensorFlow Lite model
            tfliteInterpreter = Interpreter(loadModelFile("plant_disease_model.tflite"))
            Log.d(TAG, "Model loaded successfully")
            
            // Load labels
            labels = FileUtil.loadLabels(reactContext, "labels.txt")
            Log.d(TAG, "Labels loaded successfully, count: ${labels?.size}")
        } catch (e: Exception) {
            Log.e(TAG, "Failed to initialize TensorFlow Lite module", e)
            e.printStackTrace()
        }
    }

    override fun getName(): String {
        return "TensorFlowLiteModule"
    }

    @Throws(IOException::class)
    private fun loadModelFile(modelName: String): MappedByteBuffer {
        Log.d(TAG, "Loading model file: $modelName")
        val fileDescriptor: AssetFileDescriptor = reactApplicationContext.assets.openFd(modelName)
        val inputStream = FileInputStream(fileDescriptor.fileDescriptor)
        val fileChannel: FileChannel = inputStream.channel
        val startOffset: Long = fileDescriptor.startOffset
        val declaredLength: Long = fileDescriptor.declaredLength
        Log.d(TAG, "Model file size: $declaredLength bytes")
        return fileChannel.map(FileChannel.MapMode.READ_ONLY, startOffset, declaredLength)
    }

    @ReactMethod
    fun runInference(imagePath: String, promise: Promise) {
        Log.d(TAG, "Running inference on image: $imagePath")
        
        if (tfliteInterpreter == null) {
            Log.e(TAG, "Model not loaded")
            promise.reject("ERROR", "Model not loaded")
            return
        }

        try {
            // Log input tensor info
            val inputTensor = tfliteInterpreter!!.getInputTensor(0)
            val inputShape = inputTensor.shape()
            val inputDataType = inputTensor.dataType()
            Log.d(TAG, "Input tensor shape: ${inputShape.contentToString()}, data type: $inputDataType")
            
            // Log output tensor info
            val outputTensor = tfliteInterpreter!!.getOutputTensor(0)
            val outputShape = outputTensor.shape()
            val outputDataType = outputTensor.dataType()
            Log.d(TAG, "Output tensor shape: ${outputShape.contentToString()}, data type: $outputDataType")

            // Load and preprocess the image
            Log.d(TAG, "Loading bitmap from path: $imagePath")
            val bitmap = BitmapFactory.decodeFile(imagePath.replace("file://", ""))
            if (bitmap == null) {
                Log.e(TAG, "Failed to decode bitmap from path: $imagePath")
                promise.reject("ERROR", "Failed to decode image")
                return
            }
            Log.d(TAG, "Original bitmap size: ${bitmap.width}x${bitmap.height}")
            
            // Resize to 224x224 as expected by the model
            val resizedBitmap = Bitmap.createScaledBitmap(bitmap, 224, 224, true)
            Log.d(TAG, "Resized bitmap size: ${resizedBitmap.width}x${resizedBitmap.height}")
            
            // Create and preprocess TensorImage as FLOAT32
            var tensorImage = TensorImage(DataType.FLOAT32)
            tensorImage.load(resizedBitmap)
            Log.d(TAG, "TensorImage buffer size: ${tensorImage.buffer.remaining()} bytes")

            // Normalize input to [-1, 1] to match MobileNetV2
            val imageProcessor = ImageProcessor.Builder()
                .add(ResizeOp(224, 224, ResizeOp.ResizeMethod.BILINEAR))
                .add(NormalizeOp(127.5f, 127.5f))  // (x - 127.5) / 127.5
                .build()

            tensorImage = imageProcessor.process(tensorImage)
            Log.d(TAG, "Processed tensor image buffer size: ${tensorImage.buffer.remaining()} bytes")
            
            // Prepare output buffer
            val outputBuffer = TensorBuffer.createFixedSize(outputShape, outputDataType)
            Log.d(TAG, "Created output buffer with shape: ${outputShape.contentToString()}")
            
            // Run inference
            Log.d(TAG, "Running inference...")
            tfliteInterpreter!!.run(tensorImage.buffer, outputBuffer.buffer.rewind())
            Log.d(TAG, "Inference completed successfully")
            
            // Process output
            val probabilities = outputBuffer.floatArray
            Log.d(TAG, "Output probabilities array size: ${probabilities.size}")
            
            // Find the label with highest probability
            var maxIndex = 0
            var maxProb = probabilities[0]
            for (i in 1 until probabilities.size) {
                if (probabilities[i] > maxProb) {
                    maxProb = probabilities[i]
                    maxIndex = i
                }
            }
            
            val predictedLabel = if (maxIndex < labels!!.size) labels!![maxIndex] else "Unknown"
            Log.d(TAG, "Predicted label: $predictedLabel, Confidence: $maxProb")
            
            // Prepare result
            val result: WritableMap = Arguments.createMap()
            result.putString("label", predictedLabel)
            result.putDouble("confidence", maxProb.toDouble())
            
            promise.resolve(result)
        } catch (e: Exception) {
            Log.e(TAG, "Inference failed", e)
            e.printStackTrace()
            promise.reject("ERROR", "Inference failed: ${e.message}")
        }
    }
}