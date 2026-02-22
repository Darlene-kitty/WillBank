import { useTheme } from '@/contexts/theme-context';
import { useAuth } from '@/contexts/auth-context';
import { ApiService } from '@/services/api.service';
import { DashboardData } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  ActivityIndicator, 
  RefreshControl
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function DashboardModernScreen() {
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

  const totalBalance = dashboardData?.totalBalance || 8720.76;
  const accounts = dashboardData?.accounts || [];
  const recentActivity = dashboardData?.recentTransactions || [];

  // Données de démonstration pour correspondre au design
  const quickStats = [
    { label: 'Income', amount: '+$234', color: '#00D09E', icon: 'arrow-down' },
    { label: 'Expense', amount: '-$240', color: '#FF3B30', icon: 'arrow-up' },
    { label: 'Loan', amount: '$120', color: '#00BCD4', icon: 'cash' },
  ];

  const transactions = [
    { id: 1, title: 'Food & Drinks', date: '26/06/21', amount: -829, icon: 'restaurant', color: '#8B5CF6' },
    { id: 2, title: 'Freelancing Work', date: '26/06/21', amount: +822, icon: 'briefcase', color: '#00BCD4' },
    { id: 3, title: 'Shopping', date: '26/06/21', amount: -829, icon: 'cart', color: '#FF6B35' },
  ];

  const budgets = [
    { title: 'Food & Drinks', spent: 1200, total: 2000, color: '#00D09E', icon: 'restaurant' },
    { title: 'Shopping', spent: 800, total: 1500, color: '#FF6B35', icon: 'cart' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={[styles.headerBtn, { backgroundColor: colors.card }]}>
            <Text style={[styles.headerBtnText, { color: colors.text }]}>Manage</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.headerBtn, styles.headerBtnPrimary, { backgroundColor: '#00BCD4' }]}>
            <Text style={styles.headerBtnTextWhite}>Deposit</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => router.push('/notifications')}>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="menu" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        {/* User Info */}
        <View style={styles.userInfo}>
          <View style={[styles.userAvatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>
              {client?.firstName?.charAt(0) || 'S'}
            </Text>
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>
            {client?.firstName} {client?.lastName}
          </Text>
        </View>

        {/* Balance Card with Chart */}
        <Animated.View 
          entering={FadeInDown.duration(400)}
          style={[styles.balanceCard]}
        >
          <View style={styles.balanceCardGradient}>
            <View style={styles.balanceHeader}>
              <View>
                <Text style={styles.balanceLabel}>Total Balance</Text>
                <Text style={styles.balanceAmount}>${totalBalance.toFixed(2)}</Text>
              </View>
              <TouchableOpacity style={styles.topUpBtn}>
                <Text style={styles.topUpText}>Top Up</Text>
              </TouchableOpacity>
            </View>

            {/* Chart Placeholder */}
            <View style={styles.chartContainer}>
              <View style={styles.chartLine} />
              
              {/* Price Tag */}
              <View style={styles.priceTag}>
                <Text style={styles.priceTagText}>${(totalBalance * 0.12).toFixed(2)}</Text>
              </View>
            </View>

            {/* Quick Stats */}
            <View style={styles.quickStats}>
              {quickStats.map((stat, index) => (
                <View key={index} style={styles.statItem}>
                  <Ionicons name={stat.icon as any} size={16} color={stat.color} />
                  <Text style={[styles.statAmount, { color: stat.color }]}>{stat.amount}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </Animated.View>

        {/* Transactions Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Transactions</Text>
            <TouchableOpacity style={styles.dateFilter}>
              <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.dateText, { color: colors.textSecondary }]}>26/06/21</Text>
              <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {transactions.map((transaction, index) => (
            <Animated.View
              key={transaction.id}
              entering={FadeInDown.delay(100 * index).duration(400)}
            >
              <TouchableOpacity 
                style={[styles.transactionItem, { backgroundColor: colors.card }]}
                onPress={() => router.push('/transaction-history')}
              >
                <View style={styles.transactionLeft}>
                  <View style={[styles.transactionIcon, { backgroundColor: transaction.color + '20' }]}>
                    <Ionicons name={transaction.icon as any} size={24} color={transaction.color} />
                  </View>
                  <View>
                    <Text style={[styles.transactionTitle, { color: colors.text }]}>
                      {transaction.title}
                    </Text>
                    <Text style={[styles.transactionDate, { color: colors.textSecondary }]}>
                      {transaction.date}
                    </Text>
                  </View>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  { color: transaction.amount > 0 ? '#00D09E' : '#FF3B30' }
                ]}>
                  {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Monthly Budgets */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Monthly Budgets</Text>
          
          <View style={styles.budgetsRow}>
            {budgets.map((budget, index) => (
              <Animated.View
                key={index}
                entering={FadeInDown.delay(200 + index * 100).duration(400)}
                style={[styles.budgetCard, { backgroundColor: colors.card }]}
              >
                <View style={[styles.budgetIcon, { backgroundColor: budget.color + '20' }]}>
                  <Ionicons name={budget.icon as any} size={24} color={budget.color} />
                </View>
                <Text style={[styles.budgetTitle, { color: colors.text }]}>{budget.title}</Text>
                <Text style={[styles.budgetAmount, { color: colors.textSecondary }]}>
                  ${budget.spent.toLocaleString()}
                </Text>
                
                {/* Progress Bar */}
                <View style={[styles.progressBar, { backgroundColor: colors.cardSecondary }]}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        backgroundColor: budget.color,
                        width: `${(budget.spent / budget.total) * 100}%`
                      }
                    ]} 
                  />
                </View>
                
                <TouchableOpacity style={styles.budgetAction}>
                  <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Account Spendings Chart */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Account Spendings</Text>
          
          <View style={[styles.spendingsCard, { backgroundColor: colors.card }]}>
            <View style={styles.donutChart}>
              <View style={styles.donutCenter}>
                <Text style={[styles.donutAmount, { color: colors.text }]}>$5.2K</Text>
                <Text style={[styles.donutLabel, { color: colors.textSecondary }]}>Total</Text>
              </View>
            </View>
            
            <View style={styles.spendingsLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#00BCD4' }]} />
                <Text style={[styles.legendText, { color: colors.textSecondary }]}>$1099.33</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#FF6B35' }]} />
                <Text style={[styles.legendText, { color: colors.textSecondary }]}>$899.00</Text>
              </View>
            </View>
          </View>

          {/* Category Tags */}
          <View style={styles.categoryTags}>
            <TouchableOpacity style={[styles.categoryTag, { backgroundColor: '#FFB800' + '20' }]}>
              <Ionicons name="fast-food" size={16} color="#FFB800" />
              <Text style={[styles.categoryTagText, { color: '#FFB800' }]}>Foods & Drinks</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.categoryTag, { backgroundColor: '#8B5CF6' + '20' }]}>
              <Ionicons name="car" size={16} color="#8B5CF6" />
              <Text style={[styles.categoryTagText, { color: '#8B5CF6' }]}>Vehicle</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.categoryTag, { backgroundColor: '#00D09E' + '20' }]}>
              <Ionicons name="game-controller" size={16} color="#00D09E" />
              <Text style={[styles.categoryTagText, { color: '#00D09E' }]}>Entertainment</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: '#00D09E' }]}
        onPress={() => router.push('/new-transfer')}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  headerBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  headerBtnPrimary: {
    shadowColor: '#00BCD4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  headerBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  headerBtnTextWhite: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  userAvatar: {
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
  userName: {
    fontSize: 18,
    fontWeight: '600',
  },
  balanceCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#1E88E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  balanceCardGradient: {
    backgroundColor: '#1E88E5',
    padding: 20,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  balanceLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginBottom: 8,
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
  },
  topUpBtn: {
    backgroundColor: '#00BCD4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  topUpText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  chartContainer: {
    marginVertical: 20,
    position: 'relative',
    height: 80,
  },
  chartLine: {
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 1,
    marginTop: 40,
  },
  priceTag: {
    position: 'absolute',
    right: 20,
    top: 10,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  priceTagText: {
    color: '#1E88E5',
    fontSize: 12,
    fontWeight: '700',
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 16,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statAmount: {
    fontSize: 14,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  dateFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  dateText: {
    fontSize: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
  budgetsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  budgetCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  budgetIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  budgetTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  budgetAmount: {
    fontSize: 12,
    marginBottom: 12,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  budgetAction: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  spendingsCard: {
    padding: 20,
    borderRadius: 16,
    marginTop: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  donutChart: {
    alignItems: 'center',
    marginBottom: 20,
  },
  donutCenter: {
    alignItems: 'center',
  },
  donutAmount: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  donutLabel: {
    fontSize: 14,
    marginTop: 4,
  },
  spendingsLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 13,
  },
  categoryTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  categoryTagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00D09E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
