import React, { useEffect, useState } from "react";
import { Button, Modal, Text, View } from "react-native";
import { restart, useStallionUpdate } from "react-native-stallion";

export const StallionUpdateModal = () => {
  const { isRestartRequired } = useStallionUpdate();
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (isRestartRequired) {
      setModalVisible(true);
    }
  }, [isRestartRequired]);

  const handleRestart = () => {
    setModalVisible(false);
    restart(); // Trigger Stallion restart
  };

  return (
    <Modal transparent visible={modalVisible}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#00000088",
        }}
      >
        <View
          style={{ backgroundColor: "#fff", padding: 20, borderRadius: 10 }}
        >
          <Text style={{ marginBottom: 10 }}>
            A new update is ready to install.
          </Text>
          <Button title="Restart App" onPress={handleRestart} />
        </View>
      </View>
    </Modal>
  );
};
