<template>
    <div class="dashboard-container">
      <el-card class="dashboard-card">
        <h2>Total Sales</h2>
        <el-statistic :value="totalSales" prefix="$" />
      </el-card>
  
      <el-card class="dashboard-card">
        <h2>Sales Overview</h2>
        <div ref="barChart" class="chart"></div>
      </el-card>
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from 'vue';
  import * as echarts from 'echarts';
  import { dashboardService } from '@/services/dashboardService';
  
  export default {
    setup() {
      const totalSales = ref(0);
      const salesData = ref([]);
      const barChart = ref(null);
  
      const fetchTotalSales = async () => {
        const response = await dashboardService.getTotalSales();
        totalSales.value = response.data.totalSales;
      };
  
      const fetchSalesByMonth = async () => {
        const response = await dashboardService.getSalesByMonth();
        salesData.value = response.data;
        initChart();
      };
  
      const initChart = () => {
        if (barChart.value) {
          const barInstance = echarts.init(barChart.value);
  
          const barOption = {
            xAxis: { 
              type: 'category', 
              data: salesData.value.map((s) => s.month),
              axisLabel: {
                color: '#606266'
              }
            },
            yAxis: { 
              type: 'value',
              axisLabel: {
                formatter: '${value}'
              }
            },
            series: [{ 
              data: salesData.value.map((s) => s.totalSales), 
              type: 'bar',
              itemStyle: {
                color: '#409EFF'
              }
            }],
            tooltip: {
              trigger: 'axis',
              formatter: '{b}<br/>Sales: <b>${c}</b>'
            }
          };
  
          barInstance.setOption(barOption);
        }
      };
  
      onMounted(() => {
        fetchTotalSales();
        fetchSalesByMonth();
      });
  
      return { totalSales, salesData, barChart };
    },
  };
  </script>
  
  <style scoped>
  .dashboard-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 1200px;
    margin: 0 auto;
  }
  
  .dashboard-card {
    padding: 20px;
    border-radius: 8px;
  }
  
  .dashboard-card h2 {
    color: #303133;
    margin-top: 0;
    margin-bottom: 16px;
    font-size: 18px;
  }
  
  .chart {
    width: 100%;
    height: 400px;
  }
  </style>