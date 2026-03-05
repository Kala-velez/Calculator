import { Text, View } from "react-native";
import { CalculatorButton } from "../components/CalculatorButton";
import { Colors } from "../constants/Colors";
import { useCalculator } from "../hooks/useCalculator";
import { globalStyles } from "../styles/global-styles";

export default function HomeScreen() {
  const { number, buildNumber, clean, selectOperation, calculate } =
    useCalculator();

  return (
    <View style={globalStyles.background}>
      <View style={globalStyles.calculatorContainer}>
        <Text style={{ color: "white", fontSize: 40 }}>{number}</Text>

        <View style={globalStyles.row}>
          <CalculatorButton label="7" onPress={() => buildNumber("7")} />
          <CalculatorButton label="8" onPress={() => buildNumber("8")} />
          <CalculatorButton label="9" onPress={() => buildNumber("9")} />
          <CalculatorButton
            label="/"
            color={Colors.primary}
            onPress={() => selectOperation("/")}
          />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton label="4" onPress={() => buildNumber("4")} />
          <CalculatorButton label="5" onPress={() => buildNumber("5")} />
          <CalculatorButton label="6" onPress={() => buildNumber("6")} />
          <CalculatorButton
            label="*"
            color={Colors.primary}
            onPress={() => selectOperation("*")}
          />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton label="1" onPress={() => buildNumber("1")} />
          <CalculatorButton label="2" onPress={() => buildNumber("2")} />
          <CalculatorButton label="3" onPress={() => buildNumber("3")} />
          <CalculatorButton
            label="-"
            color={Colors.primary}
            onPress={() => selectOperation("-")}
          />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton
            label="0"
            doubleSize
            onPress={() => buildNumber("0")}
          />
          <CalculatorButton
            label="="
            color={Colors.primary}
            onPress={calculate}
          />
          <CalculatorButton
            label="+"
            color={Colors.primary}
            onPress={() => selectOperation("+")}
          />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton
            label="C"
            color={Colors.lightGray}
            blackText
            onPress={clean}
          />
        </View>
      </View>
    </View>
  );
}
