import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  StyleSheet,
  Alert,
  Button,
} from "react-native";

// Sample cars
const sampleCars = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    pricePerDay: 35,
    imageUrl: "https://source.unsplash.com/800x600/?car,toyota",
  },
  {
    id: 2,
    make: "BMW",
    model: "3 Series",
    pricePerDay: 80,
    imageUrl: "https://source.unsplash.com/800x600/?car,bmw",
  },
  {
    id: 3,
    make: "Mercedes",
    model: "C-Class",
    pricePerDay: 95,
    imageUrl: "https://source.unsplash.com/800x600/?car,mercedes",
  },
];

export default function App() {
  const [screen, setScreen] = useState("login");
  const [user, setUser] = useState(null);
  const [cars, setCars] = useState(sampleCars);
  const [query, setQuery] = useState("");

  // Admin inputs
  const [makeInput, setMakeInput] = useState("");
  const [modelInput, setModelInput] = useState("");
  const [priceInput, setPriceInput] = useState("");

  // Booking flow
  const [selectedCar, setSelectedCar] = useState(null);
  const [bookingDays, setBookingDays] = useState("1");
  const [modalVisible, setModalVisible] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);

  // Login handler
  function handleLoginAs(role) {
    setUser({ role, name: role === "admin" ? "Admin User" : "Customer" });
    setScreen(role === "admin" ? "admin" : "customer");
  }

  // Admin: add car
  function handleAddCar() {
    if (!makeInput || !modelInput || !priceInput) {
      Alert.alert("Error", "Please enter all details");
      return;
    }

    const newCar = {
      id: Date.now(),
      make: makeInput,
      model: modelInput,
      pricePerDay: Number(priceInput),
      imageUrl: `https://source.unsplash.com/800x600/?car,${makeInput}`,
    };
    setCars([newCar, ...cars]);
    setMakeInput("");
    setModelInput("");
    setPriceInput("");
  }

  // Booking modal open
  function openBookingModal(car) {
    setSelectedCar(car);
    setBookingDays("1");
    setModalVisible(true);
  }

  // Confirm booking
  function confirmBooking() {
    const days = Math.max(1, parseInt(bookingDays) || 1);
    const total = selectedCar.pricePerDay * days;
    setCurrentBooking({ car: selectedCar, days, total });
    setModalVisible(false);
    setScreen("confirmation");
  }

  const filteredCars = cars.filter((c) =>
    c.make.toLowerCase().includes(query.toLowerCase()) ||
    c.model.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CarBooker 🚗</Text>

      {/* Screens */}
      {screen === "login" && (
        <View style={styles.centeredBox}>
          <Text style={styles.title}>Welcome to CarBooker</Text>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => handleLoginAs("customer")}
          >
            <Text style={styles.btnText}>Login as Customer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnDark}
            onPress={() => handleLoginAs("admin")}
          >
            <Text style={styles.btnText}>Login as Admin</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === "admin" && (
        <View>
          <Text style={styles.title}>Add a Car</Text>
          <TextInput
            style={styles.input}
            placeholder="Make"
            value={makeInput}
            onChangeText={setMakeInput}
          />
          <TextInput
            style={styles.input}
            placeholder="Model"
            value={modelInput}
            onChangeText={setModelInput}
          />
          <TextInput
            style={styles.input}
            placeholder="Price per day"
            keyboardType="numeric"
            value={priceInput}
            onChangeText={setPriceInput}
          />
          <Button title="Add Car" onPress={handleAddCar} />
          <Text style={[styles.title, { marginTop: 20 }]}>Available Cars</Text>
          <FlatList
            data={cars}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
                <Text style={styles.cardTitle}>
                  {item.make} {item.model}
                </Text>
                <Text style={styles.cardPrice}>${item.pricePerDay}/day</Text>
              </View>
            )}
          />
        </View>
      )}

      {screen === "customer" && (
        <View>
          <TextInput
            style={styles.input}
            placeholder="Search car..."
            value={query}
            onChangeText={setQuery}
          />
          <FlatList
            data={filteredCars}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
                <Text style={styles.cardTitle}>
                  {item.make} {item.model}
                </Text>
                <Text style={styles.cardPrice}>${item.pricePerDay}/day</Text>
                <TouchableOpacity
                  style={styles.btnPrimary}
                  onPress={() => openBookingModal(item)}
                >
                  <Text style={styles.btnText}>Book</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      )}

      {screen === "confirmation" && currentBooking && (
        <View style={styles.centeredBox}>
          <Text style={styles.title}>Booking Confirmed ✅</Text>
          <Image
            source={{ uri: currentBooking.car.imageUrl }}
            style={styles.cardImage}
          />
          <Text style={styles.cardTitle}>
            {currentBooking.car.make} {currentBooking.car.model}
          </Text>
          <Text>Days: {currentBooking.days}</Text>
          <Text>Amount Due: ${currentBooking.total}</Text>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => setScreen("customer")}
          >
            <Text style={styles.btnText}>Back to Browse</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Booking Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            {selectedCar && (
              <>
                <Text style={styles.title}>
                  {selectedCar.make} {selectedCar.model}
                </Text>
                <Image source={{ uri: selectedCar.imageUrl }} style={styles.cardImage} />
                <Text>Price: ${selectedCar.pricePerDay}/day</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Number of days"
                  keyboardType="numeric"
                  value={bookingDays}
                  onChangeText={setBookingDays}
                />
                <View style={{ flexDirection: "row", gap: 10 }}>
                  <Button title="Cancel" onPress={() => setModalVisible(false)} />
                  <Button title="Confirm" onPress={confirmBooking} />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f7",
    padding: 16,
    paddingTop: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 6,
    backgroundColor: "#fff",
  },
  btnPrimary: {
    backgroundColor: "#4f46e5",
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
    alignItems: "center",
  },
  btnDark: {
    backgroundColor: "#111827",
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardPrice: {
    color: "#6b7280",
    marginBottom: 6,
  },
  centeredBox: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
});
