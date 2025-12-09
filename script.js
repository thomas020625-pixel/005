Highcharts.chart('container', {

    title: {
        // Updated Title
        text: 'Asian Visitor Count by Country/Region//亞洲各國訪臺旅客數',
        align: 'left'
    },

    subtitle: {
        // Updated Subtitle (Source information is not provided in the table)
        text: 'Data by Year (Years 109 to 113 in local calendar)',
        align: 'left'
    },

    yAxis: {
        title: {
            // Updated Y-axis title
            text: 'Number of Visitors/旅客人數'
        }
    },

    xAxis: {
        // Explicitly set categories for the years 109 to 113
        categories: ['109', '110', '111', '112', '113'],
        accessibility: {
            // Updated X-axis range description
            rangeDescription: 'Range: Year 109 to 113'
        }
    },

    legend: {
        layout: 'vertical',
        align: 'right',
        verticalAlign: 'middle'
    },

    plotOptions: {
        series: {
            label: {
                connectorAllowed: false
            },
            // Remove pointStart as we are using explicit categories
        }
    },

    // Updated Series Data from the image table
    series: [{
        name: 'Japan',
        data: [
            269659,
            10056,
            87616,
            928235,
            null // #####
        ]
    }, {
        name: 'Korea',
        data: [
            178911,
            3300,
            51748,
            744727,
            null // #####
        ]
    }, {
        name: 'Hong Kong',
        data: [
            162318,
            9594,
            31009,
            1104519,
            1198217
        ]
    }, {
        name: 'China',
        data: [
            null, // #####
            13267,
            24378,
            null, // #####
            null  // #####
        ]
    }, {
        name: 'Malaysia',
        data: [
            72705,
            6205,
            59035,
            437491,
            429727
        ]
    }, {
        name: 'Singapore',
        data: [
            49946,
            2417,
            69507,
            463893,
            447841
        ]
    }],

    responsive: {
        rules: [{
            condition: {
                maxWidth: 500
            },
            chartOptions: {
                legend: {
                    layout: 'horizontal',
                    align: 'center',
                    verticalAlign: 'bottom'
                }
            }
        }]
    }

});