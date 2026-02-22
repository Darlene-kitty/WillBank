import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View,
  TextInput,
  Alert,
  Linking
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function ContactSupportScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCall = (number: string) => {
    Linking.openURL(`tel:${number}`);
  };

  const handleEmail = () => {
    Linking.openURL('mailto:support@willbank.com');
  };

  const handleChat = () => {
    Alert.alert('Chat en direct', 'Le chat sera disponible prochainement');
  };

  const handleSubmit = () => {
    if (!subject || !message) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }
    Alert.alert('Message envoyé', 'Nous vous répondrons dans les plus brefs délais');
    setSubject('');
    setMessage('');
  };

  const quickActions = [
    { 
      icon: 'call', 
      title: 'Appeler', 
      subtitle: 'Service client 24/7',
      color: '#00D09E',
      action: () => handleCall('+33123456789')
    },
    { 
      icon: 'mail', 
      title: 'Email', 
      subtitle: 'support@willbank.com',
      color: '#1E88E5',
      action: handleEmail
    },
    { 
      icon: 'chatbubbles', 
      title: 'Chat', 
      subtitle: 'Réponse instantanée',
      color: '#8B5CF6',
      action: handleChat
    },
  ];

  const faqItems = [
    {
      question: 'Comment réinitialiser mon mot de passe ?',
      answer: 'Allez dans Profil > Sécurité > Changer le mot de passe'
    },
    {
      question: 'Comment faire un virement ?',
      answer: 'Cliquez sur le bouton + en bas à droite du dashboard'
    },
    {
      question: 'Mes transactions sont-elles sécurisées ?',
      answer: 'Oui, toutes les transactions sont chiffrées et sécurisées'
    },
    {
      question: 'Comment ajouter un bénéficiaire ?',
      answer: 'Allez dans Bénéficiaires > Ajouter un bénéficiaire'
    },
  ];

  const emergencyContacts = [
    { title: 'Opposition carte', number: '+33 1 23 45 67 00', available: '24/7' },
    { title: 'Fraude', number: '+33 1 23 45 67 01', available: '24/7' },
    { title: 'Assistance technique', number: '+33 1 23 45 67 02', available: '24/7' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Contactez-nous</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <Animated.View 
          entering={FadeInDown.duration(400)}
          style={styles.section}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Actions Rapides</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickActionCard, { backgroundColor: colors.card }]}
                onPress={action.action}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
                  <Ionicons name={action.icon as any} size={28} color={action.color} />
                </View>
                <Text style={[styles.quickActionTitle, { color: colors.text }]}>
                  {action.title}
                </Text>
                <Text style={[styles.quickActionSubtitle, { color: colors.textSecondary }]}>
                  {action.subtitle}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Contact Form */}
        <Animated.View 
          entering={FadeInDown.delay(100).duration(400)}
          style={[styles.section, { backgroundColor: colors.card }]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="mail" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Envoyer un message</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.label, { color: colors.text }]}>Sujet</Text>
            <TextInput
              style={[styles.input, { 
                backgroundColor: colors.backgroundSecondary, 
                color: colors.text,
                borderColor: colors.border
              }]}
              placeholder="Ex: Problème de connexion"
              placeholderTextColor={colors.textSecondary}
              value={subject}
              onChangeText={setSubject}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.label, { color: colors.text }]}>Message</Text>
            <TextInput
              style={[styles.textArea, { 
                backgroundColor: colors.backgroundSecondary, 
                color: colors.text,
                borderColor: colors.border
              }]}
              placeholder="Décrivez votre problème ou question..."
              placeholderTextColor={colors.textSecondary}
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity 
            style={[styles.submitButton, { backgroundColor: colors.primary }]}
            onPress={handleSubmit}
          >
            <Ionicons name="send" size={20} color="#fff" />
            <Text style={styles.submitButtonText}>Envoyer</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Emergency Contacts */}
        <Animated.View 
          entering={FadeInDown.delay(200).duration(400)}
          style={[styles.section, { backgroundColor: colors.card }]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="alert-circle" size={24} color={colors.error} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Urgences</Text>
          </View>

          {emergencyContacts.map((contact, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.emergencyItem, { borderBottomColor: colors.border }]}
              onPress={() => handleCall(contact.number)}
            >
              <View style={styles.emergencyLeft}>
                <Text style={[styles.emergencyTitle, { color: colors.text }]}>
                  {contact.title}
                </Text>
                <Text style={[styles.emergencyNumber, { color: colors.textSecondary }]}>
                  {contact.number}
                </Text>
                <Text style={[styles.emergencyAvailable, { color: colors.success }]}>
                  Disponible {contact.available}
                </Text>
              </View>
              <View style={[styles.callButton, { backgroundColor: colors.error }]}>
                <Ionicons name="call" size={20} color="#fff" />
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* FAQ */}
        <Animated.View 
          entering={FadeInDown.delay(300).duration(400)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="help-circle" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Questions Fréquentes</Text>
          </View>

          {faqItems.map((item, index) => (
            <View 
              key={index}
              style={[styles.faqItem, { backgroundColor: colors.card }]}
            >
              <View style={styles.faqQuestion}>
                <Ionicons name="help-circle-outline" size={20} color={colors.primary} />
                <Text style={[styles.faqQuestionText, { color: colors.text }]}>
                  {item.question}
                </Text>
              </View>
              <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
                {item.answer}
              </Text>
            </View>
          ))}

          <TouchableOpacity 
            style={[styles.viewAllButton, { backgroundColor: colors.cardSecondary }]}
          >
            <Text style={[styles.viewAllButtonText, { color: colors.primary }]}>
              Voir toutes les questions
            </Text>
            <Ionicons name="chevron-forward" size={20} color={colors.primary} />
          </TouchableOpacity>
        </Animated.View>

        {/* Office Hours */}
        <Animated.View 
          entering={FadeInDown.delay(400).duration(400)}
          style={[styles.section, { backgroundColor: colors.card }]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="time" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Horaires d&apos;ouverture</Text>
          </View>

          <View style={styles.hoursItem}>
            <Text style={[styles.hoursDay, { color: colors.text }]}>Lundi - Vendredi</Text>
            <Text style={[styles.hoursTime, { color: colors.textSecondary }]}>9h00 - 18h00</Text>
          </View>
          <View style={styles.hoursItem}>
            <Text style={[styles.hoursDay, { color: colors.text }]}>Samedi</Text>
            <Text style={[styles.hoursTime, { color: colors.textSecondary }]}>9h00 - 13h00</Text>
          </View>
          <View style={styles.hoursItem}>
            <Text style={[styles.hoursDay, { color: colors.text }]}>Dimanche</Text>
            <Text style={[styles.hoursTime, { color: colors.error }]}>Fermé</Text>
          </View>

          <View style={[styles.note, { backgroundColor: colors.cardSecondary }]}>
            <Ionicons name="information-circle" size={20} color={colors.primary} />
            <Text style={[styles.noteText, { color: colors.textSecondary }]}>
              Le service d&apos;urgence est disponible 24/7
            </Text>
          </View>
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 11,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    minHeight: 120,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emergencyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  emergencyLeft: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emergencyNumber: {
    fontSize: 14,
    marginBottom: 4,
  },
  emergencyAvailable: {
    fontSize: 12,
    fontWeight: '600',
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faqItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  faqQuestionText: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  faqAnswer: {
    fontSize: 14,
    lineHeight: 20,
    paddingLeft: 28,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  viewAllButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  hoursItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  hoursDay: {
    fontSize: 15,
    fontWeight: '600',
  },
  hoursTime: {
    fontSize: 15,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  noteText: {
    fontSize: 13,
    flex: 1,
  },
});
