import { AfterViewInit, Component, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';
import { HttpServiceService } from '../http-service.service';
import { resultData } from '../result-data';

@Component({
  selector: 'app-topic',
  templateUrl: './topic.component.html',
  styleUrls: ['./topic.component.css']
})
export class TopicComponent implements AfterViewInit {

  // Variables to hold canvas and chart context
  canvas: any;
  ctx: any;

  // ViewChild decorator to access the canvas element in the template
  @ViewChild('pieCanvas') pieCanvas!: { nativeElement: any };

  // Variable to hold the pie chart instance
  pieChart: any;

  constructor(private http: HttpServiceService) { }

  // Array to hold data for chart labels and values
  private data: resultData[] = [];

  ngAfterViewInit(): void {
    // Initialize the pie chart
    this.pieChartBrowser();

    // Make an HTTP request to get topic data from the server
    this.http.proccessGetRequest("countByTopic").subscribe((result) => {
      console.log(result);

      // Extract keys (topics) and their corresponding values from the result
      const keys = Object.keys(result);
      for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        if (key) {
          this.data.push({ "key": key, "value": result[key] });
        }
      }

      // Prepare labels and chart data for the chart
      const labels = this.data.map(item => item.key);
      const chartData = keys.map(key => result[key]);

      // Update the chart's labels and data
      this.pieChart.data.labels = labels;
      this.pieChart.data.datasets[0].data = chartData;

      // Update the chart to reflect the new data
      this.pieChart.update();
    });
  }

  pieChartBrowser(): void {
    // Get canvas element and its context
    this.canvas = this.pieCanvas.nativeElement;
    this.ctx = this.canvas.getContext('2d');

    // Set canvas dimensions
    this.ctx.canvas.width = 1400;
    this.ctx.canvas.height = 590;

    // Create the pie chart using Chart.js
    this.pieChart = new Chart(this.ctx, {
      type: 'bar',
      data: {
        labels: [], // Will be populated with topic labels
        datasets: [
          {
            label: "Topic count",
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
            data: [], // Will be populated with topic data values
          },
        ],
      },
      options: {
        responsive: false,
        plugins: {
          title: {
            display: true,
            text: 'Topic bar chart',
            color: 'navy',
            position: 'bottom',
            align: 'center',
            font: {
              weight: 'bold'
            },
            padding: 8,
            fullSize: true,
          }
        },
      },
    });
  }
}
