import { LightningElement } from 'lwc';
import PortfolioAssets from '@salesforce/resourceUrl/PortfolioAssets'
export default class PortfolioPersonalProjects extends LightningElement {
    BMICalculator = `${PortfolioAssets}/PortfolioAssets/Projects/BMICalculator.png`
    AlarmClock = `${PortfolioAssets}/PortfolioAssets/Projects/AlarmClock.png`
    CurrencyCalculator = `${PortfolioAssets}/PortfolioAssets/Projects/CurrencyCalculator.png`
    WeatherApp = `${PortfolioAssets}/PortfolioAssets/Projects/WeatherApp.png`
    SurveyApp = `${PortfolioAssets}/PortfolioAssets/Projects/Survey.png`
    NoteApp = `${PortfolioAssets}/PortfolioAssets/Projects/NoteTakingApp.png`

    projects=[
        {
            "name":"BMI Calculator App",
            "img":this.BMICalculator,
            "link":"https://qasimportfolio-dev-ed.develop.my.site.com/bmi-calculator"
        },
        {
            "name":"Alarm Clock App",
            "img":this.AlarmClock,
            "link":"https://qasimportfolio-dev-ed.develop.my.site.com/alarm-clock"
        },
        {
            "name":"Curreny Converter App",
            "img":this.CurrencyCalculator,
            "link":"https://qasimportfolio-dev-ed.develop.my.site.com/currency-convert"
        },
        {
            "name":"Weather App",
            "img":this.WeatherApp,
            "link":"https://rolustech10-dev-ed.develop.my.site.com/SohaibSaqib/weather-application"
          //  "link":"https://qasimportfolio-dev-ed.develop.my.site.com/weather-app"
        },
        {
            "name":"Survey App",
            "img":this.SurveyApp,
            "link":"https://qasimportfolio-dev-ed.develop.my.site.com/Survey/s/"
        },
        {
            "name":"Note Taking App",
            "img":this.NoteApp,
            "link":"https://rolustech10-dev-ed.develop.my.site.com/SohaibSaqib/note-taking-app"
           /* "link":"https://qasimportfolio-dev-ed.develop.my.site.com/note-taking-app"*/
        }
    ]
}