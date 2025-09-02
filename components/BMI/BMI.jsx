import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

const BMI = () => {
  const [weight, setWeight] = useState("");
  const [heightFeet, setHeightFeet] = useState("");
  const [heightInch, setHeightInch] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [advice, setAdvice] = useState("");

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const f = parseFloat(heightFeet);
    const i = parseFloat(heightInch);

    if (!w || !f) {
      setBmi(null);
      setStatus("Please enter valid numbers");
      return;
    }

    const heightMeter = f * 0.3048 + i * 0.0254;
    const bmiValue = (w / (heightMeter * heightMeter)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Underweight");
      setAdvice("You may need to put on some weight.");
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setStatus("Normal Weight");
      setAdvice("You are at a healthy weight for your height.");
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setStatus("Overweight");
      setAdvice("It’s advised to lose some weight.");
    } else {
      setStatus("Obesity");
      setAdvice("Your health is at risk, lose weight.");
    }
  };

  return (
    <View className="flex-1 w-full bg-gray-100 p-2 items-center justify-center">
      <View className="bg-white rounded-2xl p-6 w-full shadow-md">
        <Text className="text-2xl font-bold text-blue-600 mb-4 text-center">
          BMI Calculator
        </Text>

        {/* Weight Input */}
        <Text className="text-gray-700 mb-1">Weight (kg)</Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2 mb-3 bg-white"
          keyboardType="numeric"
          placeholder="Enter your weight"
          value={weight}
          onChangeText={setWeight}
        />

        {/* Height Feet */}
        <Text className="text-gray-700 mb-1">Height (feet)</Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2 mb-3 bg-white"
          keyboardType="numeric"
          placeholder="Enter height in feet"
          value={heightFeet}
          onChangeText={setHeightFeet}
        />

        {/* Height Inch */}
        <Text className="text-gray-700 mb-1">Height (inch)</Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2 mb-4 bg-white"
          keyboardType="numeric"
          placeholder="Enter height in inches"
          value={heightInch}
          onChangeText={setHeightInch}
        />

        {/* Button */}
        <TouchableOpacity
          onPress={calculateBMI}
          className="bg-blue-600 py-3 rounded-xl"
        >
          <Text className="text-white font-bold text-center text-lg">
            Calculate
          </Text>
        </TouchableOpacity>

        {/* Result */}
        {bmi && (
          <View className="mt-6 bg-gray-50 p-4 rounded-xl">
            <Text className="text-lg font-semibold text-gray-800 mb-2 text-center">
              Your BMI: <Text className="text-blue-600">{bmi}</Text>
            </Text>
            <Text className="text-gray-700 text-center mb-1">
              Status: <Text className="font-semibold">{status}</Text>
            </Text>
            <Text className="text-gray-600 text-center">{advice}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default BMI;
