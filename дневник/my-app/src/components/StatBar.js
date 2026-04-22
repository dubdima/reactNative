import { defaultRouteInfo } from "expo-router/build/global-state/routeInfo";
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function StatBar({label, value}){
    const safeValue = Math.max (0, Math.min(value, 100))

    return(
        <View style={styles.container}>
            <Text>
                {label}: {safeValue}
            </Text>
            <View style={styles.barBack}>
                <View style={[styles.barFill, {width:`${safeValue}%`}]}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 5
    },
    barBack: {
        width: "100%",
        height: 10,
        backgroundColor: "#ccc",
        borderRadius: 5
    },
    barFill: {
        height: 10,
        backgroundColor: "green",
        borderRadius: 5
    }
})