import { AnimatedCard } from '@/components/animated-card';
import { AnimatedFAB } from '@/components/animated-fab';
import { useTheme } from '@/contexts/theme-context';
import { useAuth } from '@/contexts/auth-context';
import { ApiService } from '@/services/api.service';
import { DashboardData } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, RefreshControl } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function DashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { client, isAuthenticated } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboard = async () => {
    if (!client) return;
    
    try {
      const data = await ApiService.getDashboard(client.id);
      setDashboardData(data);
    } catch (error) {
      console.error('Erreur lors du chargement du dashboard:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboard();
  };

  useEffect(() => {
    if (isAuthenticated && client) {
      loadDashboard();
    }
  }, [isAuthenticated, client]);

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centerContent, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
          Chargement...
        </Text>
      </View>
    );
  }

  const totalBalance = dashboardData?.totalBalance || 0;
  const accounts = dashboardData?.accounts || [];
  const recentActivity = dashboardData?.recentTransactions || [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
              <Text style={styles.avatarText}>
                {client?.firstName?.charAt(0) || 'W'}
              </Text>
            </View>
            <View>
              <Text style={[styles.greeting, { color: colors.textSecondary }]}>Bonjour,</Text>
              <Text style={[styles.userName, { color: colors.text }]}>
                {client?.firstName || 'Client'}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => router.push('/notifications')}>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <AnimatedCard style={[styles.balanceCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.balanceLabel, { color: colors.textSecondary }]}>Solde Total</Text>
          <Text style={[styles.balanceAmount, { color: colors.text }]}>
            {totalBalance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
          </Text>
          
          {accounts.length === 0 ? (
            <Text style={[styles.noDataText, { color: colors.textSecondary }]}>
              Aucun compte disponible
            </Text>
          ) : (
            accounts.map((account) => (
              <Pressable 
                key={account.id} 
                style={({ pressed }) => [
                  styles.accountItem, 
                  { 
                    backgroundColor: colors.cardSecondary,
                    opacity: pressed ? 0.7 : 1,
                    transform: [{ scale: pressed ? 0.98 : 1 }],
                  }
                ]}
                onPress={() => router.push(`/account-details?id=${account.id}`)}
              >
                <View style={styles.accountLeft}>
                  <View style={[styles.accountIcon, { backgroundColor: colors.primary }]}>
                    <Ionicons 
                      name={account.accountType === 'SAVINGS' ? 'wallet' : 'card'} 
                      size={24} 
                      color="#fff" 
                    />
                  </View>
                  <View>
                    <Text style={[styles.accountName, { color: colors.text }]}>
                      {account.accountType === 'CHECKING' ? 'Compte Courant' : 
                       account.accountType === 'SAVINGS' ? 'Compte Épargne' : 
                       'Compte Professionnel'}
                    </Text>
                    <Text style={[styles.accountNumber, { color: colors.textSecondary }]}>
                      **** {account.accountNumber.slice(-4)}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.accountBalance, { color: colors.text }]}>
                  {account.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                </Text>
              </Pressable>
            ))
          )}
        </AnimatedCard>

        <Animated.View 
          entering={FadeInDown.delay(200).duration(400)}
          style={styles.actionButtons}
        >
          <Pressable 
            style={({ pressed }) => [
              styles.actionBtn,
              { opacity: pressed ? 0.7 : 1 }
            ]}
            onPress={() => router.push('/new-transfer')}
          >
            <View style={[styles.actionBtnIcon, { backgroundColor: colors.cardSecondary }]}>
              <Ionicons name="arrow-forward" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.actionBtnText, { color: colors.text }]}>Virement</Text>
          </Pressable>
          
          <Pressable 
            style={({ pressed }) => [
              styles.actionBtn,
              { opacity: pressed ? 0.7 : 1 }
            ]}
            onPress={() => router.push('/transaction-history')}
          >
            <View style={[styles.actionBtnIcon, { backgroundColor: colors.cardSecondary }]}>
              <Ionicons name="time-outline" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.actionBtnText, { color: colors.text }]}>Historique</Text>
          </Pressable>
          
          <Pressable 
            style={({ pressed }) => [
              styles.actionBtn,
              { opacity: pressed ? 0.7 : 1 }
            ]}
            onPress={() => router.push('/beneficiaries')}
          >
            <View style={[styles.actionBtnIcon, { backgroundColor: colors.cardSecondary }]}>
              <Ionicons name="people-outline" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.actionBtnText, { color: colors.text }]}>Bénéficiaires</Text>
          </Pressable>
          
          <Pressable 
            style={({ pressed }) => [
              styles.actionBtn,
              { opacity: pressed ? 0.7 : 1 }
            ]}
            onPress={() => router.push('/profile')}
          >
            <View style={[styles.actionBtnIcon, { backgroundColor: colors.cardSecondary }]}>
              <Ionicons name="person-outline" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.actionBtnText, { color: colors.text }]}>Profil</Text>
          </Pressable>
        </Animated.View>

        <View style={styles.recentActivity}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Activité Récente</Text>
            <TouchableOpacity onPress={() => router.push('/transaction-history')}>
              <Text style={[styles.viewAllText, { color: colors.primary }]}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          {recentActivity.length === 0 ? (
            <Text style={[styles.noDataText, { color: colors.textSecondary }]}>
              Aucune transaction récente
            </Text>
          ) : (
            recentActivity.slice(0, 5).map((transaction, index) => (
              <Animated.View 
                key={transaction.id} 
                entering={FadeInDown.delay(300 + index * 50).duration(400)}
              >
                <Pressable 
                  style={({ pressed }) => [
                    styles.transactionItem,
                    { backgroundColor: colors.card, opacity: pressed ? 0.7 : 1 }
                  ]}
                >
                  <View style={styles.transactionLeft}>
                    <View style={[styles.transactionIcon, { backgroundColor: colors.cardSecondary }]}>
                      <Ionicons 
                        name={
                          transaction.transactionType === 'DEPOSIT' ? 'arrow-down' :
                          transaction.transactionType === 'WITHDRAWAL' ? 'arrow-up' :
                          transaction.transactionType === 'TRANSFER' ? 'swap-horizontal' :
                          'card'
                        } 
                        size={20} 
                        color={colors.primary} 
                      />
                    </View>
                    <View>
                      <Text style={[styles.transactionName, { color: colors.text }]}>
                        {transaction.description || transaction.transactionType}
                      </Text>
                      <Text style={[styles.transactionDate, { color: colors.textSecondary }]}>
                        {new Date(transaction.createdAt).toLocaleDateString('fr-FR')}
                      </Text>
                    </View>
                  </View>
                  <Text style={[
                    styles.transactionAmount,
                    transaction.transactionType === 'DEPOSIT' ? styles.positiveAmount : styles.negativeAmount
                  ]}>
                    {transaction.transactionType === 'DEPOSIT' ? '+' : '-'}
                    {transaction.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                  </Text>
                </Pressable>
              </Animated.View>
            ))
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.fabContainer}>
        <AnimatedFAB 
          onPress={() => router.push('/new-transfer')}
          icon="add"
          color={colors.primary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  greeting: {
    fontSize: 14,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
  },
  balanceCard: {
    margin: 20,
    marginTop: 10,
    padding: 24,
    borderRadius: 20,
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 24,
    letterSpacing: -1,
  },
  accountItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginTop: 12,
  },
  accountLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  accountIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accountName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  accountNumber: {
    fontSize: 13,
  },
  accountBalance: {
    fontSize: 16,
    fontWeight: '700',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 20,
    marginTop: 20,
  },
  actionBtn: {
    alignItems: 'center',
    gap: 8,
  },
  actionBtnIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '500',
  },
  recentActivity: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionName: {
    fontSize: 16,
    fontWeight: '600',
  },
  transactionDate: {
    fontSize: 14,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  positiveAmount: {
    color: '#34C759',
  },
  negativeAmount: {
    color: '#FF3B30',
  },
  noDataText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
});