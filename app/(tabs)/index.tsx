import { Link } from "expo-router";
import { Text } from "react-native";
import Screen from "@/components/screen";

export default function App() {
  return (
    <Screen className="p-5">
        <Text className="text-5xl font-sans-extrabold ">Home</Text>
      <Link
        href="/onboarding"
        className="mt-4 font-sans-bold rounded bg-primary text-white p-4"
      >
        Go to onboarding
      </Link>
      <Link href="/sign-in" className="mt-4 font-sans-bold rounded bg-primary text-white p-4">
        Go to sign-in
      </Link>
      <Link href="/sign-up" className="mt-4 font-sans-bold rounded bg-primary text-white p-4">
        Go to sign-up
      </Link>
    </Screen>
  );
}
