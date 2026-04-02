import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { styled } from "nativewind";

const SafeAreaView = styled(RNSafeAreaView);

interface ScreenProps {
  children: React.ReactNode;
  className?: string;
}

export default function Screen({ children, className }: ScreenProps) {
  return (
    <SafeAreaView className={`flex-1 bg-background ${className ?? ""}`}>
      {children}
    </SafeAreaView>
  );
}
