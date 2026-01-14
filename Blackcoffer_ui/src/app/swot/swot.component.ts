import { AfterViewInit, Component, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto'; // Import Chart.js library
import { HttpServiceService } from '../http-service.service'; // Import your HTTP service
import { resultData } from '../result-data'; // Import your result data model

@Component({
  selector: 'app-swot',
  templateUrl: './swot.component.html',
  styleUrls: ['./swot.component.css']
})
export class SwotComponent implements AfterViewInit {

  canvas: any;
  ctx: any;
  @ViewChild('pieCanvas') pieCanvas!: { nativeElement: any }; // Reference to the canvas element

  pieChart: any; // Variable to hold the chart instance

  constructor(private http: HttpServiceService) { }

  private data: resultData[] = []; // Array to store the fetched data
  ngAfterViewInit(): void {
    this.pieChartBrowser(); // Initialize the chart
    this.http.proccessGetRequest("countBySwot").subscribe((result) => {
      console.log(result);
      const keys = Object.keys(result);

      // Loop through the fetched data and extract keys and values
      for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        if (key) {
          this.data.push({ "key": key, "value": result[key] });
        }
      }

      // Extract labels and chart data from the fetched data
      const labels = this.data.map(item => item.key);
      const chartData = keys.map(key => result[key]);

      // Update chart labels and data, then update the chart
      this.pieChart.data.labels = labels;
      this.pieChart.data.datasets[0].data = chartData;
      this.pieChart.update();
    });

  }

  pieChartBrowser(): void {
    this.canvas = this.pieCanvas.nativeElement; // Get canvas element
    this.ctx = this.canvas.getContext('2d'); // Get canvas 2d context

    this.ctx.canvas.width = 590; // Set canvas width
    this.ctx.canvas.height = 100; // Set canvas height

    // Create a new Chart instance for the PolarArea chart
    this.pieChart = new Chart(this.ctx, {
      type: 'polarArea', // Set chart type
      data: {
        labels: [], // Initialize empty labels
        datasets: [
          {
            label: "Likelihood count",
            backgroundColor: [
              '#2ecc71',
              '#3498db',
              '#95a5a6',
              '#9b59b6',
              '#f1c40f',
              '#e74c3c',
            ],
            borderColor: ['red', 'blue', 'fuchsia', 'green', 'navy', 'black'],
            borderWidth: 2,
            data: [], // Initialize empty chart data
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: ' Swot PolarArea chart',
            color: 'navy',
            position: 'bottom',
            align: 'center',
            font: {
              weight: 'bold'
            },
            padding: 8,
            fullSize: true,
          }
        }
      },
    });
  }
}
