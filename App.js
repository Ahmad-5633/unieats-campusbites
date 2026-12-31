import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert,
} from 'react-native';

const COLORS = {
  background: '#F8F6F0',
  green: '#173F35',
  orange: '#E88745',
  white: '#FFFFFF',
  grey: '#858585',
  lightGreen: '#E8EFE9',
};

const STORAGE_KEY = '@unieats_app_data_v1';

const CAFETERIAS = [
  {
    id: 'c1',
    name: 'Campus Kitchen',
    description: 'Burgers, pizzas and delicious snacks',
    emoji: '🍔',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700',
    menuIds: ['1', '2', '3', '4', '5', '6', '7', '8', '12'],
  },
  {
    id: 'c2',
    name: 'Brew & Bite',
    description: 'Coffee, tea, shakes and desserts',
    emoji: '☕',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=700',
    menuIds: ['13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24'],
  },
  {
    id: 'c3',
    name: "Student's Spot",
    description: 'Sandwiches, shawarma and refreshments',
    emoji: '🥪',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700',
    menuIds: ['9', '10', '11', '12', '14', '16'],
  },
];

const MENU = [
  {
    id: '1', name: 'Chicken Burger', category: 'Burgers',
    price: 450, description: 'Juicy chicken patty with fresh vegetables',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700',
  },
  {
    id: '2', name: 'Zinger Burger', category: 'Burgers',
    price: 500, description: 'Crispy zinger with special sauce',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=700',
  },
  {
    id: '3', name: 'Beef Burger', category: 'Burgers',
    price: 550, description: 'Classic beef patty with cheese',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=700',
  },
  {
    id: '4', name: 'Cheese Burger', category: 'Burgers',
    price: 480, description: 'Loaded cheese burger with creamy sauce',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700',
  },
  {
    id: '5', name: 'Cheese Pizza', category: 'Pizza',
    price: 650, description: 'Loaded with cheese and fresh toppings',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700',
  },
  {
    id: '6', name: 'Chicken Tikka Pizza', category: 'Pizza',
    price: 750, description: 'Spicy chicken tikka with mozzarella',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=700',
  },
  {
    id: '7', name: 'Fajita Pizza', category: 'Pizza',
    price: 750, description: 'Chicken fajita with capsicum and cheese',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700',
  },
  {
    id: '8', name: 'Pepperoni Pizza', category: 'Pizza',
    price: 800, description: 'Classic pizza with rich toppings',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=700',
  },
  {
    id: '9', name: 'Club Sandwich', category: 'Snacks',
    price: 350, description: 'Chicken, egg and cheese sandwich',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700',
  },
  {
    id: '10', name: 'Grilled Sandwich', category: 'Snacks',
    price: 300, description: 'Grilled sandwich with cheese filling',
    image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=700',
  },
  {
    id: '11', name: 'Chicken Shawarma', category: 'Snacks',
    price: 250, description: 'Chicken wrap with garlic sauce',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=700',
  },
  {
    id: '12', name: 'French Fries', category: 'Snacks',
    price: 200, description: 'Crispy golden potato fries',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700',
  },
  {
    id: '13', name: 'Cold Coffee', category: 'Drinks',
    price: 250, description: 'Chilled creamy coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700',
  },
  {
    id: '14', name: 'Fresh Lime', category: 'Drinks',
    price: 150, description: 'Refreshing fresh lime drink',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700',
  },
  {
    id: '15', name: 'Chocolate Shake', category: 'Drinks',
    price: 300, description: 'Thick chocolate milkshake',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700',
  },
  {
    id: '16', name: 'Mint Margarita', category: 'Drinks',
    price: 220, description: 'Chilled mint and lemon drink',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700',
  },
  {
    id: '17', name: 'Doodh Patti Chai', category: 'Tea',
    price: 100, description: 'Traditional Pakistani milk tea',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=700',
  },
  {
    id: '18', name: 'Karak Chai', category: 'Tea',
    price: 120, description: 'Strong and aromatic karak tea',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=700',
  },
  {
    id: '19', name: 'Green Tea', category: 'Tea',
    price: 80, description: 'Light and refreshing green tea',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700',
  },
  {
    id: '20', name: 'Hot Coffee', category: 'Tea',
    price: 180, description: 'Freshly prepared hot coffee',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700',
  },
  {
    id: '21', name: 'Chocolate Cake', category: 'Desserts',
    price: 300, description: 'Rich and delicious chocolate cake',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700',
  },
  {
    id: '22', name: 'Brownie', category: 'Desserts',
    price: 200, description: 'Soft chocolate brownie',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700',
  },
  {
    id: '23', name: 'Ice Cream', category: 'Desserts',
    price: 180, description: 'Creamy and delicious ice cream',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700',
  },
  {
    id: '24', name: 'Donut', category: 'Desserts',
    price: 150, description: 'Fresh glazed sweet donut',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700',
  },
];

const PAYMENT_METHODS = [
  'Cash on Pickup',
  'JazzCash',
  'Easypaisa',
  'Card',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [cart, setCart] = useState([]);
  const [cartCafe, setCartCafe] = useState(null);
  const [orders, setOrders] = useState([]);
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const today = new Date();
  const todayString =
    today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');

  const [pickupDate, setPickupDate] = useState(todayString);
  const [pickupTime, setPickupTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Pickup');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // LOAD DATA FROM ASYNC STORAGE
  useEffect(() => {
    async function loadData() {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedData !== null) {
          const parsedData = JSON.parse(savedData);

          setCart(
            Array.isArray(parsedData.cart) ? parsedData.cart : []
          );

          setCartCafe(parsedData.cartCafe || null);

          setOrders(
            Array.isArray(parsedData.orders) ? parsedData.orders : []
          );
        }

        setIsDataLoaded(true);
        console.log('UniEats data loaded successfully!');
      } catch (error) {
        console.log('Error loading data:', error);
        Alert.alert(
          'Storage Error',
          'Saved data could not be loaded.'
        );
      }
    }

    loadData();
  }, []);

  // SAVE DATA TO ASYNC STORAGE
  useEffect(() => {
    async function saveData() {
      try {
        const dataToSave = {
          cart: cart,
          cartCafe: cartCafe,
          orders: orders,
        };

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(dataToSave)
        );

        console.log('UniEats data saved successfully!');
      } catch (error) {
        console.log('Error saving data:', error);
      }
    }

    if (isDataLoaded) {
      saveData();
    }
  }, [cart, cartCafe, orders, isDataLoaded]);

  const categories = [
    'All',
    ...new Set(
      MENU.filter((item) =>
        selectedCafe?.menuIds.includes(item.id)
      ).map((item) => item.category)
    ),
  ];

  const filteredMenu = selectedCafe
    ? MENU.filter((item) => {
        const belongsToCafe = selectedCafe.menuIds.includes(item.id);
        const categoryMatch =
          selectedCategory === 'All' ||
          item.category === selectedCategory;
        const searchMatch =
          item.name.toLowerCase().includes(search.toLowerCase());

        return belongsToCafe && categoryMatch && searchMatch;
      })
    : [];

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function openCafe(cafe) {
    if (cart.length > 0 && cartCafe?.id !== cafe.id) {
      Alert.alert(
        'Different Cafeteria',
        'Your cart already contains items from ' +
          cartCafe.name +
          '. Please place that order or clear your cart first.'
      );
      return;
    }

    setSelectedCafe(cafe);
    setSelectedCategory('All');
    setSearch('');
  }

  function backToCafeterias() {
    setSelectedCafe(null);
    setSelectedCategory('All');
    setSearch('');
  }

  function addToCart(item) {
    if (cartCafe && cartCafe.id !== selectedCafe.id) {
      Alert.alert(
        'Different Cafeteria',
        'Please complete your current cafeteria order first.'
      );
      return;
    }

    setCartCafe(selectedCafe);

    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return previousCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...previousCart, { ...item, quantity: 1 }];
    });

    Alert.alert(
      'Added to Cart',
      item.name + ' added successfully!'
    );
  }

  function changeQuantity(id, amount) {
    setCart((previousCart) => {
      const updatedCart = previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0);

      if (updatedCart.length === 0) {
        setCartCafe(null);
      }

      return updatedCart;
    });
  }

  function removeFromCart(id) {
    setCart((previousCart) => {
      const updatedCart = previousCart.filter(
        (item) => item.id !== id
      );

      if (updatedCart.length === 0) {
        setCartCafe(null);
      }

      return updatedCart;
    });
  }

  function clearCart() {
    setCart([]);
    setCartCafe(null);
  }

  function placeOrder() {
    if (cart.length === 0) {
      Alert.alert('Empty Cart', 'Please add food items first.');
      return;
    }

    if (!pickupDate.trim() || !pickupTime.trim()) {
      Alert.alert(
        'Missing Information',
        'Please enter your pickup date and time.'
      );
      return;
    }

    const newOrder = {
      id: String(Date.now()),
      cafeteriaName: cartCafe?.name || 'Campus Cafeteria',
      items: [...cart],
      total: total,
      date: new Date().toLocaleDateString(),
      pickupDate: pickupDate,
      pickupTime: pickupTime,
      paymentMethod: paymentMethod,
      specialInstructions: specialInstructions.trim(),
      paymentStatus:
        paymentMethod === 'Cash on Pickup'
          ? 'Pay at pickup'
          : 'Demo payment - not processed',
      status: 'Confirmed',
    };

    setOrders((previousOrders) => [
      newOrder,
      ...previousOrders,
    ]);

    clearCart();
    setPickupTime('');
    setPickupDate(todayString);
    setPaymentMethod('Cash on Pickup');
    setSpecialInstructions('');
    setActiveTab('Orders');
    setSelectedCafe(null);

    Alert.alert(
      'Order Confirmed! 🎉',
      'Your order has been placed successfully.\n\n' +
        'Cafeteria: ' + newOrder.cafeteriaName +
        '\nOrder ID: #' + newOrder.id.slice(-5) +
        '\nPickup Date: ' + newOrder.pickupDate +
        '\nPickup Time: ' + newOrder.pickupTime +
        '\nPayment: ' + newOrder.paymentMethod +
        '\nTotal: Rs. ' + newOrder.total,
      [{ text: 'OK' }]
    );
  }

  function FoodCard({ item }) {
    return (
      <View style={styles.foodCard}>
        <Image
          source={{ uri: item.image }}
          style={styles.foodImage}
        />

        <View style={styles.foodInfo}>
          <Text style={styles.foodName}>{item.name}</Text>
          <Text style={styles.foodDescription}>
            {item.description}
          </Text>

          <View style={styles.foodBottom}>
            <Text style={styles.foodPrice}>
              Rs. {item.price}
            </Text>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.addButtonText}>+ Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
    function HomeScreen() {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.smallHeading}>WELCOME TO</Text>
            <Text style={styles.logoText}>UniEats.</Text>
          </View>

          <View style={styles.headerIcon}>
            <Text style={{ fontSize: 22 }}>🍽️</Text>
          </View>
        </View>

        <View style={styles.welcomeBanner}>
          <Text style={styles.bannerSmall}>
            YOUR CAMPUS, YOUR FOOD
          </Text>

          <Text style={styles.bannerTitle}>
            Delicious food, {'\n'}just a few taps away.
          </Text>

          <Text style={styles.bannerDescription}>
            Order from your favourite campus cafeteria.
          </Text>

          <Text style={styles.bannerEmoji}>🍔</Text>
        </View>

        {!selectedCafe ? (
          <>
            <Text style={styles.sectionTitle}>
              Explore Cafeterias
            </Text>

            <Text style={styles.cafeSubtitle}>
              Choose a cafeteria to explore its menu.
            </Text>

            <FlatList
              data={CAFETERIAS}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item: cafe }) => (
                <TouchableOpacity
                  style={styles.cafeCard}
                  onPress={() => openCafe(cafe)}
                  activeOpacity={0.85}
                >
                  <Image
                    source={{ uri: cafe.image }}
                    style={styles.cafeImage}
                  />

                  <View style={styles.cafeInfo}>
                    <Text style={styles.cafeName}>
                      {cafe.emoji} {cafe.name}
                    </Text>

                    <Text style={styles.cafeDescription}>
                      {cafe.description}
                    </Text>

                    <Text style={styles.cafeExplore}>
                      Explore Menu →
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </>
        ) : (
          <>
            <TouchableOpacity
              style={styles.backButton}
              onPress={backToCafeterias}
            >
              <Text style={styles.backButtonText}>
                ← All Cafeterias
              </Text>
            </TouchableOpacity>

            <View style={styles.selectedCafeBanner}>
              <Text style={styles.selectedCafeEmoji}>
                {selectedCafe.emoji}
              </Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.selectedCafeName}>
                  {selectedCafe.name}
                </Text>

                <Text style={styles.selectedCafeDescription}>
                  {selectedCafe.description}
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>
              Find your food
            </Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Search your favourite food..."
              placeholderTextColor="#999"
              value={search}
              onChangeText={setSearch}
            />

            <Text style={styles.sectionTitle}>Categories</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoryScroll}
              keyboardShouldPersistTaps="handled"
            >
              {categories.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.categoryButton,
                    selectedCategory === category &&
                      styles.activeCategory,
                  ]}
                  onPress={() => setSelectedCategory(category)}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory === category &&
                        styles.activeCategoryText,
                    ]}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.menuHeading}>
              <Text style={styles.sectionTitle}>Our Menu</Text>

              <Text style={styles.menuCount}>
                {filteredMenu.length} items
              </Text>
            </View>

            {filteredMenu.length === 0 ? (
              <Text style={styles.emptyText}>
                No items found.
              </Text>
            ) : (
              <FlatList
                data={filteredMenu}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                contentContainerStyle={styles.foodList}
                renderItem={({ item }) => (
                  <FoodCard item={item} />
                )}
              />
            )}
          </>
        )}
      </ScrollView>
    );
  }

  function CartScreen() {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
      >
        <Text style={styles.screenTitle}>My Cart 🛒</Text>

        <Text style={styles.screenSubtitle}>
          Review your selected food items.
        </Text>

        {cart.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🛍️</Text>

            <Text style={styles.emptyTitle}>
              Your cart is empty
            </Text>

            <Text style={styles.emptyText}>
              Add something delicious from our cafeterias.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => {
                setActiveTab('Home');
                setSelectedCafe(null);
              }}
            >
              <Text style={styles.primaryButtonText}>
                Explore Cafeterias
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.cartCafeBanner}>
              <Text style={styles.cartCafeLabel}>
                ORDERING FROM
              </Text>

              <Text style={styles.cartCafeName}>
                {cartCafe?.name}
              </Text>
            </View>

            <FlatList
              data={cart}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={styles.cartItem}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.cartImage}
                  />

                  <View style={styles.cartDetails}>
                    <Text style={styles.foodName}>
                      {item.name}
                    </Text>

                    <Text style={styles.foodPrice}>
                      Rs. {item.price}
                    </Text>

                    <View style={styles.quantityRow}>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => changeQuantity(item.id, -1)}
                      >
                        <Text style={styles.quantityText}>−</Text>
                      </TouchableOpacity>

                      <Text style={styles.quantityNumber}>
                        {item.quantity}
                      </Text>

                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => changeQuantity(item.id, 1)}
                      >
                        <Text style={styles.quantityText}>+</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => removeFromCart(item.id)}
                      >
                        <Text style={styles.removeText}>
                          Remove
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            />

            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  'Clear Cart',
                  'Are you sure you want to remove all items?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Clear', onPress: clearCart },
                  ]
                )
              }
              style={styles.clearCartButton}
            >
              <Text style={styles.removeText}>
                Clear Entire Cart
              </Text>
            </TouchableOpacity>

            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>
                Total Amount
              </Text>

              <Text style={styles.totalPrice}>
                Rs. {total}
              </Text>
            </View>

            <View style={styles.checkoutBox}>
              <Text style={styles.checkoutTitle}>
                Pickup Schedule 🕒
              </Text>

              <Text style={styles.inputLabel}>
                Pickup Date (YYYY-MM-DD)
              </Text>

              <TextInput
                style={styles.checkoutInput}
                value={pickupDate}
                onChangeText={setPickupDate}
                placeholder="2026-12-30"
                placeholderTextColor="#999"
                returnKeyType="next"
              />

              <Text style={styles.inputLabel}>Pickup Time</Text>

              <TextInput
                style={styles.checkoutInput}
                value={pickupTime}
                onChangeText={setPickupTime}
                placeholder="Example: 01:30 PM"
                placeholderTextColor="#999"
                returnKeyType="done"
              />

              <Text style={styles.checkoutTitle}>
                Special Instructions ✍️
              </Text>

              <Text style={styles.inputLabel}>
                Your Custom Message (Optional)
              </Text>

              <TextInput
                style={styles.messageInput}
                value={specialInstructions}
                onChangeText={setSpecialInstructions}
                placeholder="Write your special request here..."
                placeholderTextColor="#999"
                multiline={true}
                textAlignVertical="top"
                blurOnSubmit={false}
                returnKeyType="default"
              />

              <Text style={styles.messageHint}>
                Tell us exactly how you want your food prepared.
              </Text>

              <Text style={styles.checkoutTitle}>
                Payment Method 💳
              </Text>

              {PAYMENT_METHODS.map((method) => (
                <TouchableOpacity
                  key={method}
                  style={[
                    styles.paymentOption,
                    paymentMethod === method &&
                      styles.selectedPayment,
                  ]}
                  onPress={() => setPaymentMethod(method)}
                >
                  <Text
                    style={[
                      styles.paymentText,
                      paymentMethod === method &&
                        styles.selectedPaymentText,
                    ]}
                  >
                    {paymentMethod === method ? '●  ' : '○  '}
                    {method}
                  </Text>
                </TouchableOpacity>
              ))}

              {paymentMethod !== 'Cash on Pickup' && (
                <Text style={styles.demoNote}>
                  Demo payment only. No real transaction will be made.
                </Text>
              )}
            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={placeOrder}
            >
              <Text style={styles.primaryButtonText}>
                Confirm & Place Order
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    );
  }

  function OrdersScreen() {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.screenTitle}>My Orders 📦</Text>

        <Text style={styles.screenSubtitle}>
          Your order history and digital receipts.
        </Text>

        {orders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📋</Text>

            <Text style={styles.emptyTitle}>No orders yet</Text>

            <Text style={styles.emptyText}>
              Your placed orders will appear here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={orders}
            keyExtractor={(order) => order.id}
            scrollEnabled={false}
            renderItem={({ item: order }) => (
              <View style={styles.orderCard}>
                <View style={styles.orderTop}>
                  <Text style={styles.foodName}>
                    Order #{order.id.slice(-5)}
                  </Text>

                  <Text style={styles.orderStatus}>
                    {order.status}
                  </Text>
                </View>

                <Text style={styles.foodDescription}>
                  Ordered on: {order.date}
                </Text>

                <View style={styles.receiptDivider} />

                <Text style={styles.receiptHeading}>
                  UNIEATS - RECEIPT
                </Text>

                <Text style={styles.orderCafeName}>
                  Cafeteria: {order.cafeteriaName}
                </Text>

                <FlatList
                  data={order.items}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  renderItem={({ item }) => (
                    <View style={styles.receiptRow}>
                      <Text style={styles.orderItem}>
                        {item.name} × {item.quantity}
                      </Text>

                      <Text style={styles.receiptPrice}>
                        Rs. {item.price * item.quantity}
                      </Text>
                    </View>
                  )}
                />

                <View style={styles.receiptDivider} />

                <View style={styles.receiptRow}>
                  <Text style={styles.totalLabel}>Total Bill</Text>

                  <Text style={styles.totalPrice}>
                    Rs. {order.total}
                  </Text>
                </View>

                <View style={styles.receiptDivider} />

                <Text style={styles.receiptDetail}>
                  📅 Pickup Date: {order.pickupDate}
                </Text>

                <Text style={styles.receiptDetail}>
                  🕒 Pickup Time: {order.pickupTime}
                </Text>

                <Text style={styles.receiptDetail}>
                  💳 Payment: {order.paymentMethod}
                </Text>

                <Text style={styles.receiptDetail}>
                  Payment Status: {order.paymentStatus}
                </Text>

                {order.specialInstructions ? (
                  <View style={styles.specialMessageBox}>
                    <Text style={styles.specialMessageTitle}>
                      Customer's Special Request
                    </Text>

                    <Text style={styles.specialMessageText}>
                      {order.specialInstructions}
                    </Text>
                  </View>
                ) : null}

                <View style={styles.orderBottom}>
                  <Text style={styles.orderStatus}>
                    Order Confirmed
                  </Text>

                  <TouchableOpacity
                    onPress={() =>
                      setOrders((previousOrders) =>
                        previousOrders.filter(
                          (o) => o.id !== order.id
                        )
                      )
                    }
                  >
                    <Text style={styles.removeText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </ScrollView>
    );
  }

  function ProfileScreen() {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.screenTitle}>My Profile 👤</Text>

        <Text style={styles.screenSubtitle}>
          Your account information.
        </Text>

        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={{ fontSize: 38 }}>🎓</Text>
          </View>

          <Text style={styles.profileName}>Campus Student</Text>

          <Text style={styles.foodDescription}>
            UniEats Member
          </Text>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.profileLabel}>App Name</Text>
          <Text style={styles.profileValue}>UniEats</Text>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.profileLabel}>Total Cafeterias</Text>
          <Text style={styles.profileValue}>
            {CAFETERIAS.length}
          </Text>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.profileLabel}>Total Orders</Text>
          <Text style={styles.profileValue}>{orders.length}</Text>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.profileLabel}>Items in Cart</Text>
          <Text style={styles.profileValue}>{cartCount}</Text>
        </View>
      </ScrollView>
    );
  }
    return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.content}>
        {activeTab === 'Home' && HomeScreen()}
        {activeTab === 'Cart' && CartScreen()}
        {activeTab === 'Orders' && OrdersScreen()}
        {activeTab === 'Profile' && ProfileScreen()}
      </View>

      <View style={styles.bottomNavigation}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Cart', icon: '🛒' },
          { name: 'Orders', icon: '📦' },
          { name: 'Profile', icon: '👤' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.navItem}
            onPress={() => setActiveTab(tab.name)}
          >
            <View>
              <Text
                style={[
                  styles.navIcon,
                  activeTab === tab.name && styles.activeNavIcon,
                ]}
              >
                {tab.icon}
              </Text>

              {tab.name === 'Cart' && cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>
                    {cartCount}
                  </Text>
                </View>
              )}
            </View>

            <Text
              style={[
                styles.navText,
                activeTab === tab.name && styles.activeNavText,
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  smallHeading: {
    fontSize: 10,
    letterSpacing: 3,
    color: COLORS.grey,
    fontWeight: '700',
  },
  logoText: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.green,
  },
  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeBanner: {
    backgroundColor: COLORS.green,
    borderRadius: 22,
    padding: 23,
    marginBottom: 25,
    overflow: 'hidden',
  },
  bannerSmall: {
    color: '#D5B68D',
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '700',
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 27,
    fontWeight: '800',
    lineHeight: 34,
    marginTop: 12,
  },
  bannerDescription: {
    color: '#E3E9E4',
    fontSize: 12,
    marginTop: 10,
  },
  bannerEmoji: {
    position: 'absolute',
    right: 12,
    bottom: 8,
    fontSize: 75,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.green,
    marginBottom: 13,
  },
  cafeSubtitle: {
    color: COLORS.grey,
    fontSize: 12,
    marginTop: -5,
    marginBottom: 15,
  },
  cafeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 10,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cafeImage: {
    width: 105,
    height: 105,
    borderRadius: 13,
  },
  cafeInfo: {
    flex: 1,
    marginLeft: 13,
  },
  cafeName: {
    fontSize: 15,
    color: COLORS.green,
    fontWeight: '800',
  },
  cafeDescription: {
    fontSize: 11,
    color: COLORS.grey,
    marginTop: 7,
    lineHeight: 16,
  },
  cafeExplore: {
    color: COLORS.orange,
    fontWeight: '800',
    fontSize: 12,
    marginTop: 12,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.lightGreen,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    marginBottom: 15,
  },
  backButtonText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
  },
  selectedCafeBanner: {
    backgroundColor: COLORS.lightGreen,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  selectedCafeEmoji: {
    fontSize: 34,
    marginRight: 13,
  },
  selectedCafeName: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.green,
  },
  selectedCafeDescription: {
    color: COLORS.grey,
    fontSize: 11,
    marginTop: 4,
  },
  searchInput: {
    backgroundColor: COLORS.white,
    borderRadius: 13,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 22,
    fontSize: 13,
    color: COLORS.green,
  },
  categoryScroll: {
    marginBottom: 22,
  },
  categoryButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginRight: 9,
  },
  activeCategory: {
    backgroundColor: COLORS.green,
  },
  categoryText: {
    color: COLORS.grey,
    fontSize: 12,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: COLORS.white,
  },
  menuHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuCount: {
    color: COLORS.grey,
    fontSize: 12,
  },
  foodList: {
    paddingBottom: 20,
  },
  foodCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 10,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  foodImage: {
    width: 105,
    height: 110,
    borderRadius: 13,
  },
  foodInfo: {
    flex: 1,
    marginLeft: 13,
  },
  foodName: {
    fontSize: 15,
    color: COLORS.green,
    fontWeight: '800',
  },
  foodDescription: {
    fontSize: 11,
    color: COLORS.grey,
    marginTop: 5,
    lineHeight: 16,
  },
  foodBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  foodPrice: {
    color: COLORS.orange,
    fontWeight: '800',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 9,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  bottomNavigation: {
    height: 68,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navIcon: {
    fontSize: 20,
    color: COLORS.grey,
  },
  activeNavIcon: {
    color: COLORS.orange,
  },
  navText: {
    fontSize: 10,
    color: COLORS.grey,
    marginTop: 3,
  },
  activeNavText: {
    color: COLORS.green,
    fontWeight: '800',
  },
  cartBadge: {
    position: 'absolute',
    right: -9,
    top: -5,
    backgroundColor: COLORS.orange,
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '800',
  },
  screenTitle: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.green,
    marginTop: 15,
  },
  screenSubtitle: {
    fontSize: 13,
    color: COLORS.grey,
    marginTop: 7,
    marginBottom: 25,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 65,
  },
  emptyEmoji: {
    fontSize: 55,
    marginBottom: 15,
  },
  emptyTitle: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: '800',
  },
  emptyText: {
    color: COLORS.grey,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
  primaryButton: {
    backgroundColor: COLORS.orange,
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
  cartCafeBanner: {
    backgroundColor: COLORS.lightGreen,
    padding: 15,
    borderRadius: 13,
    marginBottom: 15,
  },
  cartCafeLabel: {
    fontSize: 9,
    color: COLORS.grey,
    fontWeight: '800',
    letterSpacing: 2,
  },
  cartCafeName: {
    color: COLORS.green,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 5,
  },
  cartItem: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 10,
    flexDirection: 'row',
    marginBottom: 13,
  },
  cartImage: {
    width: 95,
    height: 100,
    borderRadius: 12,
  },
  cartDetails: {
    flex: 1,
    marginLeft: 13,
    justifyContent: 'center',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  quantityButton: {
    width: 26,
    height: 26,
    backgroundColor: COLORS.lightGreen,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    color: COLORS.green,
    fontSize: 17,
    fontWeight: '800',
  },
  quantityNumber: {
    color: COLORS.green,
    marginHorizontal: 10,
    fontWeight: '800',
  },
  removeText: {
    color: '#C65A4A',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 12,
  },
  clearCartButton: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
  },
  totalBox: {
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 14,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    color: COLORS.green,
    fontWeight: '700',
  },
  totalPrice: {
    color: COLORS.orange,
    fontWeight: '900',
    fontSize: 17,
  },
  checkoutBox: {
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 15,
    marginTop: 18,
  },
  checkoutTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.green,
    marginBottom: 15,
    marginTop: 8,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.green,
    marginBottom: 7,
  },
  checkoutInput: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    paddingHorizontal: 13,
    height: 45,
    marginBottom: 16,
    color: COLORS.green,
    fontSize: 13,
  },
  messageInput: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 13,
    minHeight: 100,
    color: COLORS.green,
    fontSize: 13,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  messageHint: {
    fontSize: 11,
    color: COLORS.grey,
    marginBottom: 18,
    lineHeight: 16,
  },
  paymentOption: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 13,
    marginBottom: 9,
  },
  selectedPayment: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.lightGreen,
  },
  paymentText: {
    color: COLORS.grey,
    fontSize: 13,
    fontWeight: '600',
  },
  selectedPaymentText: {
    color: COLORS.green,
    fontWeight: '800',
  },
  demoNote: {
    color: COLORS.orange,
    fontSize: 11,
    marginTop: 5,
    lineHeight: 17,
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 17,
    marginBottom: 13,
  },
  orderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  orderStatus: {
    color: COLORS.orange,
    fontWeight: '800',
    fontSize: 12,
  },
  orderItem: {
    color: COLORS.grey,
    fontSize: 12,
    marginTop: 10,
    flex: 1,
  },
  orderBottom: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 12,
    marginTop: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptDivider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 13,
  },
  receiptHeading: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.green,
    marginBottom: 7,
    letterSpacing: 1,
  },
  orderCafeName: {
    color: COLORS.orange,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptPrice: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '700',
  },
  receiptDetail: {
    color: COLORS.grey,
    fontSize: 12,
    marginBottom: 9,
  },
  specialMessageBox: {
    backgroundColor: COLORS.lightGreen,
    padding: 13,
    borderRadius: 10,
    marginTop: 12,
  },
  specialMessageTitle: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 7,
  },
  specialMessageText: {
    color: COLORS.green,
    fontSize: 12,
    lineHeight: 19,
  },
  profileCard: {
    backgroundColor: COLORS.green,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  profileAvatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  profileName: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
  },
  profileInfo: {
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 13,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  profileLabel: {
    color: COLORS.grey,
    fontSize: 13,
  },
  profileValue: {
    color: COLORS.green,
    fontSize: 13,
    fontWeight: '800',
  },
});