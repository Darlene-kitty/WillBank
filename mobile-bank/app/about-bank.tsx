import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View,
  Linking,
  Image
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AboutBankScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const handleCall = () => {
    Linking.openURL('tel:+33123456789');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:contact@willbank.com');
  };

  const handleWebsite = () => {
    Linking.openURL('https://www.willbank.com');
  };

  const handleLocation = () => {
    Linking.openURL('https://maps.google.com/?q=WillBank+Paris');
  };

  const services = [
    { icon: 'card', title: 'Comptes Bancaires', description: 'Comptes courants, épargne et professionnels' },
    { icon: 'swap-horizontal', title: 'Virements', description: 'Virements instantanés et internationaux' },
    { icon: 'wallet', title: 'Cartes Bancaires', description: 'Cartes de débit et crédit personnalisables' },
    { icon: 'trending-up', title: 'Investissements', description: 'Placements et gestion de patrimoine' },
    { icon: 'shield-checkmark', title: 'Assurances', description: 'Protection complète pour vous et vos biens' },
    { icon: 'cash', title: 'Crédits', description: 'Prêts personnels, immobiliers et professionnels' },
  ];

  const stats = [
    { value: '500K+', label: 'Clients' },
    { value: '15+', label: 'Années' },
    { value: '50+', label: 'Agences' },
    { value: '24/7', label: 'Support' },
  ];

  const team = [
    { name: 'Service Client', phone: '+33 1 23 45 67 89', hours: '24/7' },
    { name: 'Conseillers', phone: '+33 1 23 45 67 90', hours: 'Lun-Ven 9h-18h' },
    { name: 'Support Technique', phone: '+33 1 23 45 67 91', hours: '24/7' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>À Propos</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Logo et Nom */}
        <Animated.View 
          entering={FadeInDown.duration(400)}
          style={styles.logoSection}
        >
          <View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
            <Ionicons name="wallet" size={48} color="#fff" />
          </View>
          <Text style={[styles.bankName, { color: colors.text }]}>WillBank</Text>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            Votre banque digitale de confiance
          </Text>
        </Animated.View>

        {/* Statistiques */}
        <Animated.View 
          entering={FadeInDown.delay(100).duration(400)}
          style={styles.statsContainer}
        >
          {stats.map((stat, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: colors.card }]}>
              <Text style={[styles.statValue, { color: colors.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
            </View>
          ))}
        </Animated.View>

        {/* À Propos */}
        <Animated.View 
          entering={FadeInDown.delay(200).duration(400)}
          style={[styles.section, { backgroundColor: colors.card }]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Notre Histoire</Text>
          </View>
          <Text style={[styles.sectionText, { color: colors.textSecondary }]}>
            Fondée en 2009, WillBank est une banque digitale innovante qui révolutionne 
            l&apos;expérience bancaire. Nous combinons technologie de pointe et service 
            personnalisé pour offrir à nos clients une expérience bancaire simple, 
            rapide et sécurisée.
          </Text>
          <Text style={[styles.sectionText, { color: colors.textSecondary }]}>
            Avec plus de 500 000 clients satisfaits et 50 agences à travers la France, 
            nous sommes fiers d&apos;être votre partenaire financier de confiance.
          </Text>
        </Animated.View>

        {/* Services */}
        <Animated.View 
          entering={FadeInDown.delay(300).duration(400)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="grid" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Nos Services</Text>
          </View>
          <View style={styles.servicesGrid}>
            {services.map((service, index) => (
              <View 
                key={index} 
                style={[styles.serviceCard, { backgroundColor: colors.card }]}
              >
                <View style={[styles.serviceIcon, { backgroundColor: colors.primary + '20' }]}>
                  <Ionicons name={service.icon as any} size={28} color={colors.primary} />
                </View>
                <Text style={[styles.serviceTitle, { color: colors.text }]}>
                  {service.title}
                </Text>
                <Text style={[styles.serviceDescription, { color: colors.textSecondary }]}>
                  {service.description}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Contact */}
        <Animated.View 
          entering={FadeInDown.delay(400).duration(400)}
          style={[styles.section, { backgroundColor: colors.card }]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="call" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Nous Contacter</Text>
          </View>

          {team.map((contact, index) => (
            <View key={index} style={styles.contactItem}>
              <View style={styles.contactLeft}>
                <Text style={[styles.contactName, { color: colors.text }]}>
                  {contact.name}
                </Text>
                <Text style={[styles.contactHours, { color: colors.textSecondary }]}>
                  {contact.hours}
                </Text>
              </View>
              <TouchableOpacity 
                style={[styles.contactButton, { backgroundColor: colors.primary }]}
                onPress={handleCall}
              >
                <Ionicons name="call" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.contactActions}>
            <TouchableOpacity 
              style={[styles.actionButton, { backgroundColor: colors.cardSecondary }]}
              onPress={handleEmail}
            >
              <Ionicons name="mail" size={24} color={colors.primary} />
              <Text style={[styles.actionButtonText, { color: colors.text }]}>Email</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionButton, { backgroundColor: colors.cardSecondary }]}
              onPress={handleWebsite}
            >
              <Ionicons name="globe" size={24} color={colors.primary} />
              <Text style={[styles.actionButtonText, { color: colors.text }]}>Site Web</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionButton, { backgroundColor: colors.cardSecondary }]}
              onPress={handleLocation}
            >
              <Ionicons name="location" size={24} color={colors.primary} />
              <Text style={[styles.actionButtonText, { color: colors.text }]}>Localiser</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Adresse */}
        <Animated.View 
          entering={FadeInDown.delay(500).duration(400)}
          style={[styles.section, { backgroundColor: colors.card }]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="location" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Siège Social</Text>
          </View>
          <Text style={[styles.addressText, { color: colors.textSecondary }]}>
            WillBank France{'\n'}
            123 Avenue des Champs-Élysées{'\n'}
            75008 Paris, France
          </Text>
          <TouchableOpacity 
            style={[styles.mapButton, { backgroundColor: colors.primary }]}
            onPress={handleLocation}
          >
            <Ionicons name="navigate" size={20} color="#fff" />
            <Text style={styles.mapButtonText}>Voir sur la carte</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Sécurité */}
        <Animated.View 
          entering={FadeInDown.delay(600).duration(400)}
          style={[styles.section, { backgroundColor: colors.card }]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-checkmark" size={24} color={colors.success} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Sécurité & Conformité</Text>
          </View>
          <View style={styles.securityBadges}>
            <View style={[styles.badge, { backgroundColor: colors.success + '20' }]}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={[styles.badgeText, { color: colors.success }]}>ACPR Agréée</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: colors.success + '20' }]}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={[styles.badgeText, { color: colors.success }]}>ISO 27001</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: colors.success + '20' }]}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={[styles.badgeText, { color: colors.success }]}>PCI DSS</Text>
            </View>
          </View>
          <Text style={[styles.securityText, { color: colors.textSecondary }]}>
            Vos données sont protégées par un chiffrement de niveau bancaire. 
            Nous sommes régulés par l&apos;ACPR et respectons toutes les normes 
            européennes de sécurité financière.
          </Text>
        </Animated.View>

        {/* Version */}
        <View style={styles.versionSection}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>
            Version 1.0.0
          </Text>
          <Text style={[styles.copyrightText, { color: colors.textSecondary }]}>
            © 2024 WillBank. Tous droits réservés.
          </Text>
        </View>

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
  logoSection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  bankName: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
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
  sectionText: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 12,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  serviceCard: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  serviceDescription: {
    fontSize: 12,
    lineHeight: 18,
  },
  contactItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  contactLeft: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  contactHours: {
    fontSize: 13,
  },
  contactButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  addressText: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 16,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
  },
  mapButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  securityBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  securityText: {
    fontSize: 14,
    lineHeight: 22,
  },
  versionSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  versionText: {
    fontSize: 14,
    marginBottom: 4,
  },
  copyrightText: {
    fontSize: 12,
  },
});
