// Import necessary modules and classes
import { AfterViewInit, Component, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';
import { HttpServiceService } from '../http-service.service';
import { resultData } from '../result-data';

// Component decorator and metadata
@Component({
  selector: 'app-intensity', // Selector for using this component in templates
  templateUrl: './intensity.component.html', // HTML template file for the component
  styleUrls: ['./intensity.component.css'] // CSS style files for the component
})
export class IntensityComponent implements AfterViewInit {

  canvas: any;
  ctx: any;

  // Using ViewChild to get a reference to the canvas element
  @ViewChild('pieCanvas') pieCanvas!: { nativeElement: any };

  pieChart: any;

  constructor(private http: HttpServiceService) { }

  // Data array to store results from the HTTP request
  private data: resultData[] = [];

  // After the view has been initialized, set up the pie chart
  ngAfterViewInit(): void {
    // Call the function to configure and render the pie chart
    this.pieChartBrowser();

    // Make an HTTP request to fetch data
    this.http.proccessGetRequest("countByIntensity").subscribe((result) => {
      console.log(result);

      // Extract keys from the result object
      const keys = Object.keys(result);

      // Iterate through the keys and populate the data array
      for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        if (key) {
          this.data.push({ "key": key, "value": result[key] });
        }
      }

      // Extract labels and chart data from the data array
      const labels = this.data.map(item => item.key);
      const chartData = keys.map(key => result[key]);

      // Update the pie chart's labels and data
      this.pieChart.data.labels = labels;
      this.pieChart.data.datasets[0].data = chartData;

      // Update the chart to reflect the new data
      this.pieChart.update();
    });
  }

  // Set up the initial configuration for the pie chart
  pieChartBrowser(): void {
    // Get canvas element and its context
    this.canvas = this.pieCanvas.nativeElement;
    this.ctx = this.canvas.getContext('2d');

    // Set canvas dimensions
    this.ctx.canvas.width = 1400;
    this.ctx.canvas.height = 590;

    // Create a new bar chart instance
    this.pieChart = new Chart(this.ctx, {
      type: 'bar',
      data: {
        labels: [], // Initial labels are empty
        datasets: [
          {
            label: "Intensity count",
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
            data: [], // Initial data is empty
          },
        ],
      },
      options: {
        maintainAspectRatio: false, // Disable maintaining aspect ratio
        responsive: false, // Disable responsive resizing
        plugins: {
          title: {
            display: true,
            text: 'Intensity bar chart', // Title for the chart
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
