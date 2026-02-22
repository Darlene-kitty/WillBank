import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  TextInput,
  TouchableOpacity, 
  View, 
  StatusBar,
  ScrollView,
  Switch 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AddCardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [walletName, setWalletName] = useState('Axis Bank');
  const [cardNumber, setCardNumber] = useState('3571 399507 50832');
  const [cardHolder, setCardHolder] = useState('Surinder Thaku');
  const [expiryDate, setExpiryDate] = useState('11/22');
  const [cvv, setCvv] = useState('080');
  const [isDefault, setIsDefault] = useState(false);
  const [cardColor, setCardColor] = useState('#2196F3');

  const cardColors = [
    '#F44336', '#E91E63', '#9C27B0', '#673AB7', 
    '#3F51B5', '#2196F3', '#03A9F4', '#00BCD4',
    '#009688', '#4CAF50', '#8BC34A', '#CDDC39',
    '#FFEB3B', '#FFC107', '#FF9800', '#FF5722'
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#2E3A59" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Your First Card</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Card Preview */}
        <View style={styles.cardPreview}>
          <LinearGradient
            colors={[cardColor, cardColor + 'CC']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            {/* Mastercard Logo */}
            <View style={styles.cardHeader}>
              <View style={styles.mastercardLogo}>
                <View style={[styles.circle, styles.circleRed]} />
                <View style={[styles.circle, styles.circleOrange]} />
              </View>
              <Text style={styles.cardBrand}>Master Card</Text>
            </View>

            {/* Card Number */}
            <Text style={styles.cardNumberPreview}>{cardNumber}</Text>

            {/* Card Footer */}
            <View style={styles.cardFooter}>
              <Text style={styles.cardHolderPreview}>{cardHolder}</Text>
              <Text style={styles.cardExpiryPreview}>{expiryDate}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Wallet Name */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Wallet Name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={walletName}
                onChangeText={setWalletName}
                placeholder="Enter wallet name"
                placeholderTextColor="#B0BEC5"
              />
            </View>
          </View>

          {/* Card Number */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Card Number</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={cardNumber}
                onChangeText={setCardNumber}
                placeholder="0000 0000 0000 0000"
                placeholderTextColor="#B0BEC5"
                keyboardType="number-pad"
                maxLength={19}
              />
              <View style={styles.mastercardLogoSmall}>
                <View style={[styles.circleSmall, styles.circleRed]} />
                <View style={[styles.circleSmall, styles.circleOrange]} />
              </View>
            </View>
          </View>

          {/* Card Holder Name */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Card Holder Name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={cardHolder}
                onChangeText={setCardHolder}
                placeholder="Enter card holder name"
                placeholderTextColor="#B0BEC5"
              />
            </View>
          </View>

          {/* Expiry Date and CVV */}
          <View style={styles.row}>
            <View style={[styles.inputSection, { flex: 1, marginRight: 12 }]}>
              <Text style={styles.inputLabel}>Expiration Date</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={expiryDate}
                  onChangeText={setExpiryDate}
                  placeholder="MM/YY"
                  placeholderTextColor="#B0BEC5"
                  keyboardType="number-pad"
                  maxLength={5}
                />
              </View>
            </View>

            <View style={[styles.inputSection, { flex: 1 }]}>
              <Text style={styles.inputLabel}>CVV</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={cvv}
                  onChangeText={setCvv}
                  placeholder="000"
                  placeholderTextColor="#B0BEC5"
                  keyboardType="number-pad"
                  maxLength={3}
                  secureTextEntry
                />
              </View>
            </View>
          </View>

          {/* Select Color */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Select Color</Text>
            <View style={styles.colorPicker}>
              {cardColors.map((color, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color },
                    cardColor === color && styles.colorOptionSelected
                  ]}
                  onPress={() => setCardColor(color)}
                >
                  {cardColor === color && (
                    <Ionicons name="checkmark" size={16} color="#fff" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Save as Default */}
          <View style={styles.switchContainer}>
            <View style={styles.switchIcon}>
              <Ionicons name="bookmark" size={20} color="#2196F3" />
            </View>
            <Text style={styles.switchLabel}>Save this Card as Default</Text>
            <Switch
              value={isDefault}
              onValueChange={setIsDefault}
              trackColor={{ false: '#E0E0E0', true: '#81C784' }}
              thumbColor={isDefault ? '#4CAF50' : '#f4f3f4'}
            />
          </View>

          {/* Continue Button */}
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
    backgroundColor: '#F5F5F5',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2E3A59',
  },
  content: {
    flex: 1,
  },
  cardPreview: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    height: 200,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mastercardLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  circleRed: {
    backgroundColor: '#EB001B',
  },
  circleOrange: {
    backgroundColor: '#F79E1B',
    marginLeft: -12,
  },
  cardBrand: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cardNumberPreview: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardHolderPreview: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  cardExpiryPreview: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  form: {
    paddingHorizontal: 24,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#90A4AE',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#2E3A59',
    height: '100%',
  },
  mastercardLogoSmall: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleSmall: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
  },
  colorPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorOptionSelected: {
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  switchIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  switchLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#2E3A59',
  },
  continueButton: {
    backgroundColor: '#2196F3',
    borderRadius: 50,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});