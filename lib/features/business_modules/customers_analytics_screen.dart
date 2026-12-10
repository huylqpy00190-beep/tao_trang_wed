import 'dart:math';

import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../shared/widgets/app_components.dart';
import 'business_models.dart';
import 'business_providers.dart';
import 'widgets/business_site_header.dart';

class CustomersAnalyticsScreen extends StatelessWidget {
  const CustomersAnalyticsScreen({super.key});

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(24, 14, 24, 24),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const BusinessSiteHeader(
          title: 'Dashboard Analytics & Khách hàng',
          subtitle:
              'Biểu đồ doanh thu, đơn hàng, lịch hẹn theo thời gian thực và hồ sơ khách hàng tổng hợp.',
        ),
        const SizedBox(height: 18),
        Expanded(
          child: AppTabs(
            tabs: const [
              Tab(text: 'Dashboard Analytics'),
              Tab(text: 'Khách hàng tổng hợp'),
            ],
            children: const [
              _AnalyticsDashboardTab(),
              _CustomersListTab(),
            ],
          ),
        ),
      ],
    ),
  );
}

class _AnalyticsDashboardTab extends ConsumerStatefulWidget {
  const _AnalyticsDashboardTab();

  @override
  ConsumerState<_AnalyticsDashboardTab> createState() =>
      _AnalyticsDashboardTabState();
}

class _AnalyticsDashboardTabState
    extends ConsumerState<_AnalyticsDashboardTab> {
  int _days = 7;

  @override
  Widget build(BuildContext context) {
    final analyticsAsync = ref.watch(dashboardAnalyticsProvider(_days));

    return analyticsAsync.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (err, _) => AsyncErrorRetryCard(
        error: err,
        onRetry: () => ref.invalidate(dashboardAnalyticsProvider(_days)),
      ),
      data: (data) => SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                SegmentedButton<int>(
                  segments: const [
                    ButtonSegment(value: 7, label: Text('7 ngày qua')),
                    ButtonSegment(value: 14, label: Text('14 ngày qua')),
                  ],
                  selected: {_days},
                  onSelectionChanged: (next) {
                    setState(() => _days = next.first);
                  },
                ),
                const SizedBox(width: 8),
                IconButton(
                  tooltip: 'Làm mới số liệu',
                  onPressed: () =>
                      ref.invalidate(dashboardAnalyticsProvider(_days)),
                  icon: const Icon(Icons.refresh),
                ),
              ],
            ),
            const SizedBox(height: 14),
            Wrap(
              spacing: 14,
              runSpacing: 14,
              children: [
                _KpiCard(
                  title: 'Tổng doanh thu đơn hàng',
                  value: formatMoney(data.totalRevenueMinor),
                  subtitle:
                      'Đã thanh toán: ${formatMoney(data.paidRevenueMinor)}',
                  icon: Icons.payments_outlined,
                  color: Colors.teal,
                ),
                _KpiCard(
                  title: 'Tổng số đơn hàng',
                  value: '${data.totalOrders}',
                  subtitle:
                      'Chờ xử lý: ${data.ordersByStatus['pending'] ?? 0} đơn',
                  icon: Icons.shopping_bag_outlined,
                  color: Colors.blueAccent,
                ),
                _KpiCard(
                  title: 'Lịch hẹn / Đặt bàn',
                  value: '${data.totalBookings}',
                  subtitle: 'Chờ xác nhận: ${data.pendingBookings} lịch',
                  icon: Icons.event_available_outlined,
                  color: Colors.orange,
                ),
                _KpiCard(
                  title: 'Khách hàng & Ưu đãi',
                  value: '${data.totalCustomers} khách',
                  subtitle:
                      '${data.activeProducts} SP • ${data.activeVouchers} Voucher mở',
                  icon: Icons.people_outline,
                  color: Colors.purple,
                ),
              ],
            ),
            const SizedBox(height: 18),
            LayoutBuilder(
              builder: (context, constraints) {
                final twoCols = constraints.maxWidth >= 960;
                final revCard = _RevenueBarChartCard(series: data.dailySeries);
                final trendCard = _ActivityLineChartCard(
                  series: data.dailySeries,
                );
                if (!twoCols) {
                  return Column(
                    children: [
                      revCard,
                      const SizedBox(height: 14),
                      trendCard,
                    ],
                  );
                }
                return Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(child: revCard),
                    const SizedBox(width: 14),
                    Expanded(child: trendCard),
                  ],
                );
              },
            ),
            const SizedBox(height: 14),
            LayoutBuilder(
              builder: (context, constraints) {
                final twoCols = constraints.maxWidth >= 960;
                final pieCard = _OrdersPieChartCard(
                  ordersByStatus: data.ordersByStatus,
                );
                final topCard = _TopProductsCard(products: data.topProducts);
                if (!twoCols) {
                  return Column(
                    children: [
                      pieCard,
                      const SizedBox(height: 14),
                      topCard,
                    ],
                  );
                }
                return Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(child: pieCard),
                    const SizedBox(width: 14),
                    Expanded(child: topCard),
                  ],
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

class _KpiCard extends StatelessWidget {
  const _KpiCard({
    required this.title,
    required this.value,
    required this.subtitle,
    required this.icon,
    required this.color,
  });

  final String title;
  final String value;
  final String subtitle;
  final IconData icon;
  final Color color;

  @override
  Widget build(BuildContext context) => SizedBox(
    width: 260,
    child: Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                CircleAvatar(
                  radius: 18,
                  backgroundColor: color.withValues(alpha: 0.14),
                  child: Icon(icon, size: 19, color: color),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    title,
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              value,
              style: Theme.of(
                context,
              ).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 4),
            Text(subtitle, style: Theme.of(context).textTheme.bodySmall),
          ],
        ),
      ),
    ),
  );
}

class _RevenueBarChartCard extends StatelessWidget {
  const _RevenueBarChartCard({required this.series});
  final List<DailyMetricPoint> series;

  @override
  Widget build(BuildContext context) {
    final maxRev = series.fold<int>(
      0,
      (prev, item) => max(prev, item.revenueMinor),
    );
    final maxY = maxRev <= 0 ? 100000.0 : (maxRev * 1.25);

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Biểu đồ doanh thu theo ngày',
              style: Theme.of(
                context,
              ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 18),
            SizedBox(
              height: 230,
              child: BarChart(
                BarChartData(
                  maxY: maxY,
                  borderData: FlBorderData(show: false),
                  gridData: const FlGridData(
                    show: true,
                    drawVerticalLine: false,
                  ),
                  titlesData: FlTitlesData(
                    topTitles: const AxisTitles(
                      sideTitles: SideTitles(showTitles: false),
                    ),
                    rightTitles: const AxisTitles(
                      sideTitles: SideTitles(showTitles: false),
                    ),
                    leftTitles: AxisTitles(
                      sideTitles: SideTitles(
                        showTitles: true,
                        reservedSize: 52,
                        getTitlesWidget: (value, _) {
                          if (value <= 0) return const Text('0');
                          if (value >= 1000000) {
                            return Text(
                              '${(value / 1000000).toStringAsFixed(1)}M',
                              style: const TextStyle(fontSize: 11),
                            );
                          }
                          return Text(
                            '${(value / 1000).round()}k',
                            style: const TextStyle(fontSize: 11),
                          );
                        },
                      ),
                    ),
                    bottomTitles: AxisTitles(
                      sideTitles: SideTitles(
                        showTitles: true,
                        reservedSize: 28,
                        getTitlesWidget: (value, _) {
                          final idx = value.toInt();
                          if (idx < 0 || idx >= series.length) {
                            return const SizedBox.shrink();
                          }
                          if (series.length > 9 && idx.isOdd) {
                            return const SizedBox.shrink();
                          }
                          return Padding(
                            padding: const EdgeInsets.only(top: 6),
                            child: Text(
                              series[idx].label,
                              style: const TextStyle(fontSize: 11),
                            ),
                          );
                        },
                      ),
                    ),
                  ),
                  barGroups: [
                    for (var i = 0; i < series.length; i++)
                      BarChartGroupData(
                        x: i,
                        barRods: [
                          BarChartRodData(
                            toY: series[i].revenueMinor.toDouble(),
                            width: series.length > 9 ? 12 : 18,
                            color: const Color(0xFF43D9C3),
                            borderRadius: const BorderRadius.vertical(
                              top: Radius.circular(6),
                            ),
                          ),
                        ],
                      ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ActivityLineChartCard extends StatelessWidget {
  const _ActivityLineChartCard({required this.series});
  final List<DailyMetricPoint> series;

  @override
  Widget build(BuildContext context) {
    final maxCount = series.fold<int>(
      0,
      (prev, item) => max(prev, max(item.orderCount, item.bookingCount)),
    );
    final maxY = maxCount <= 0 ? 5.0 : (maxCount + 2).toDouble();

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Đơn hàng & Lịch hẹn theo ngày',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const Wrap(
                  spacing: 10,
                  children: [
                    StatusPill(label: 'Đơn hàng', color: Colors.blueAccent),
                    StatusPill(label: 'Lịch hẹn', color: Colors.orange),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 18),
            SizedBox(
              height: 230,
              child: LineChart(
                LineChartData(
                  minY: 0,
                  maxY: maxY,
                  borderData: FlBorderData(show: false),
                  gridData: const FlGridData(
                    show: true,
                    drawVerticalLine: false,
                  ),
                  titlesData: FlTitlesData(
                    topTitles: const AxisTitles(
                      sideTitles: SideTitles(showTitles: false),
                    ),
                    rightTitles: const AxisTitles(
                      sideTitles: SideTitles(showTitles: false),
                    ),
                    leftTitles: AxisTitles(
                      sideTitles: SideTitles(
                        showTitles: true,
                        reservedSize: 34,
                        interval: max(1, (maxY / 4).floorToDouble()),
                        getTitlesWidget: (value, _) => Text(
                          value.toInt().toString(),
                          style: const TextStyle(fontSize: 11),
                        ),
                      ),
                    ),
                    bottomTitles: AxisTitles(
                      sideTitles: SideTitles(
                        showTitles: true,
                        reservedSize: 28,
                        interval: 1,
                        getTitlesWidget: (value, _) {
                          final idx = value.round();
                          if ((value - idx).abs() > 0.01 ||
                              idx < 0 ||
                              idx >= series.length) {
                            return const SizedBox.shrink();
                          }
                          if (series.length > 9 && idx.isOdd) {
                            return const SizedBox.shrink();
                          }
                          return Padding(
                            padding: const EdgeInsets.only(top: 6),
                            child: Text(
                              series[idx].label,
                              style: const TextStyle(fontSize: 11),
                            ),
                          );
                        },
                      ),
                    ),
                  ),
                  lineBarsData: [
                    LineChartBarData(
                      isCurved: true,
                      preventCurveOverShooting: true,
                      barWidth: 3,
                      color: Colors.blueAccent,
                      spots: [
                        for (var i = 0; i < series.length; i++)
                          FlSpot(
                            i.toDouble(),
                            series[i].orderCount.toDouble(),
                          ),
                      ],
                    ),
                    LineChartBarData(
                      isCurved: true,
                      preventCurveOverShooting: true,
                      barWidth: 3,
                      color: Colors.orange,
                      spots: [
                        for (var i = 0; i < series.length; i++)
                          FlSpot(
                            i.toDouble(),
                            series[i].bookingCount.toDouble(),
                          ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _OrdersPieChartCard extends StatelessWidget {
  const _OrdersPieChartCard({required this.ordersByStatus});
  final Map<String, int> ordersByStatus;

  static const _colors = <String, Color>{
    'pending': Colors.orange,
    'confirmed': Colors.blue,
    'paid': Colors.teal,
    'fulfilled': Colors.green,
    'cancelled': Colors.redAccent,
    'refunded': Colors.purple,
  };

  @override
  Widget build(BuildContext context) {
    final entries = ordersByStatus.entries.where((e) => e.value > 0).toList();

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Phân bổ trạng thái đơn hàng',
              style: Theme.of(
                context,
              ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 16),
            if (entries.isEmpty)
              const SizedBox(
                height: 190,
                child: EmptyStateView(
                  title: 'Chưa phát sinh đơn hàng',
                  icon: Icons.pie_chart_outline,
                ),
              )
            else
              SizedBox(
                height: 190,
                child: Row(
                  children: [
                    Expanded(
                      child: PieChart(
                        PieChartData(
                          centerSpaceRadius: 34,
                          sectionsSpace: 2,
                          sections: entries
                              .map(
                                (e) => PieChartSectionData(
                                  value: e.value.toDouble(),
                                  title: '${e.value}',
                                  radius: 50,
                                  color: _colors[e.key] ?? Colors.grey,
                                  titleStyle: const TextStyle(
                                    color: Colors.white,
                                    fontWeight: FontWeight.w700,
                                    fontSize: 12,
                                  ),
                                ),
                              )
                              .toList(growable: false),
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: entries
                          .map(
                            (e) => Padding(
                              padding: const EdgeInsets.symmetric(vertical: 4),
                              child: StatusPill(
                                label:
                                    '${orderStatusLabel(e.key)}: ${e.value}',
                                color: _colors[e.key] ?? Colors.grey,
                              ),
                            ),
                          )
                          .toList(growable: false),
                    ),
                  ],
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class _TopProductsCard extends StatelessWidget {
  const _TopProductsCard({required this.products});
  final List<TopProductMetric> products;

  @override
  Widget build(BuildContext context) => Card(
    child: Padding(
      padding: const EdgeInsets.all(18),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Top sản phẩm / gói dịch vụ bán chạy',
            style: Theme.of(
              context,
            ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 12),
          if (products.isEmpty)
            const SizedBox(
              height: 190,
              child: EmptyStateView(
                title: 'Chưa có dữ liệu bán hàng',
                icon: Icons.leaderboard_outlined,
              ),
            )
          else
            Column(
              children: [
                for (var i = 0; i < products.length; i++)
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: CircleAvatar(
                      radius: 15,
                      child: Text('${i + 1}'),
                    ),
                    title: Text(
                      products[i].name,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    subtitle: Text('Đã bán: ${products[i].quantitySold}'),
                    trailing: Text(
                      formatMoney(products[i].revenueMinor),
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                  ),
              ],
            ),
        ],
      ),
    ),
  );
}

class _CustomersListTab extends ConsumerStatefulWidget {
  const _CustomersListTab();

  @override
  ConsumerState<_CustomersListTab> createState() => _CustomersListTabState();
}

class _CustomersListTabState extends ConsumerState<_CustomersListTab> {
  final _searchCtrl = TextEditingController();
  String _source = 'all';
  String _query = '';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final filter = (source: _source, query: _query);
    final customersAsync = ref.watch(customersListProvider(filter));

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 12,
          runSpacing: 10,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            SizedBox(
              width: 280,
              child: TextField(
                controller: _searchCtrl,
                decoration: const InputDecoration(
                  hintText: 'Tìm họ tên, SĐT hoặc Email...',
                  prefixIcon: Icon(Icons.search, size: 19),
                  isDense: true,
                ),
                onChanged: (v) => setState(() => _query = v.trim()),
              ),
            ),
            SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'all', label: Text('Tất cả')),
                ButtonSegment(value: 'orders', label: Text('Có đơn hàng')),
                ButtonSegment(value: 'bookings', label: Text('Có lịch hẹn')),
              ],
              selected: {_source},
              onSelectionChanged: (next) =>
                  setState(() => _source = next.first),
            ),
            IconButton(
              tooltip: 'Làm mới',
              onPressed: () => ref.invalidate(customersListProvider(filter)),
              icon: const Icon(Icons.refresh),
            ),
          ],
        ),
        const SizedBox(height: 14),
        Expanded(
          child: customersAsync.when(
            loading: () => const Center(child: CircularProgressIndicator()),
            error: (err, _) => AsyncErrorRetryCard(
              error: err,
              onRetry: () => ref.invalidate(customersListProvider(filter)),
            ),
            data: (customers) {
              if (customers.isEmpty) {
                return const EmptyStateView(
                  title: 'Chưa có khách hàng phát sinh',
                  description:
                      'Khách hàng sẽ tự động được tổng hợp khi có đơn hàng, lịch hẹn hoặc biểu mẫu liên hệ.',
                  icon: Icons.people_outline,
                );
              }
              return ListView.separated(
                itemCount: customers.length,
                separatorBuilder: (_, __) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final c = customers[index];
                  return Card(
                    child: ListTile(
                      leading: CircleAvatar(
                        child: Text(
                          c.fullName.isNotEmpty
                              ? c.fullName[0].toUpperCase()
                              : 'K',
                        ),
                      ),
                      title: Wrap(
                        spacing: 8,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        children: [
                          Text(
                            c.fullName,
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                          if (c.orderCount > 0)
                            StatusPill(
                              label: '${c.orderCount} đơn hàng',
                              color: Colors.blueAccent,
                            ),
                          if (c.bookingCount > 0)
                            StatusPill(
                              label: '${c.bookingCount} lịch hẹn',
                              color: Colors.orange,
                            ),
                        ],
                      ),
                      subtitle: Text(
                        [
                          if (c.phone.isNotEmpty) c.phone,
                          if (c.email.isNotEmpty) c.email,
                          if (c.address.isNotEmpty) c.address,
                          'Hoạt động gần nhất: ${formatDateTimeShort(c.lastActivityAt)}',
                        ].join(' • '),
                      ),
                      trailing: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(
                            formatMoney(c.totalSpentMinor),
                            style: const TextStyle(fontWeight: FontWeight.w800),
                          ),
                          Text(
                            'Tổng chi tiêu',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                        ],
                      ),
                    ),
                  );
                },
              );
            },
          ),
        ),
      ],
    );
  }
}
