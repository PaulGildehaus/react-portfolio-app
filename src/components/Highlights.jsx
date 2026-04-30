import React, { Component } from 'react'

export default class Highlights extends Component {
  render() {
    return (
      <section id="highlights" className='anchor mb-12'>
        <div className="container m-auto px-4 sm:py-12">
          <h2 className='section-head'>Career Highlights</h2>
          <div className="sm:flex-row gap-10 mt-11">
            <div className="resume-item mb-4">
              <span className="date"> August 2025 - Current </span>
              <h3 className='highlight-head'>Software Engineer</h3>
              <p className='highlight-body'>
                Utilizing low-code development systems and new technologies, such as LLMs, 
                to create value at fast speeds and affordable prices. Have built multiple web & mobile 
                applications, client workflows, software CI/CD lifecycles, and more through consultations.
              </p>
              <span className="school">Lonocode</span>
            </div>
            <div className="resume-item mb-4">
              <span className="date"> April 2024 - January 2025 </span>
              <h3 className='highlight-head'>AI Prompt Engineering</h3>
              <p className='highlight-body'>
                Trained large language models to be more accurate when generating both 
                natural language and technical specific responses. I developed and optimized 
                hundreds of test cases, coding solutions, and natural language comprehension. 
                In addition, I analyzed over 1000 prompts' natural-language structure 
                generation, correcting and tweaking the results for significant increase
                in human understanding and consistency.
              </p>
              <span className="school">Outlier AI</span>
            </div>
            <div className="resume-item mb-4">
              <span className="date"> June 2021 - February 2024 </span>
              <h3 className='highlight-head'>CLI Engineering</h3>
              <p className='highlight-body'>
                Modified and improved the functionality of a powerful, PDFkit based, 
                inhouse CLI tool for the fully customizable creation of any type of 
                PDF, including PDF/UA (Universal Accessibility), opening the door 
                for thousands of potential client requests. Designed and implemented 
                element and positional measurement algorithms into the CLI and utilized 
                it for the creation of a repository with over 300 modular and reusable 
                PDF templates, each customized for different client needs.
              </p>
              <span className="school">Mythos</span>
            </div>
            <div className="resume-item mb-4">
              <span className="date"> January 2020 - February 2024 </span>
              <h3 className='highlight-head'>Software Automation & Data Processing</h3>
              <p className='highlight-body'>
                Designed and implemented complex automated workflows for various 
                client requests. Through the use of process automation tools, such 
                as CRON, PlanetPress, and various scripting languages, I created and 
                maintained hundreds of live, production, automated client jobs. This 
                resulted in a drop of +90% of manual employee interaction with these 
                client jobs, thus leading to significantly fewer human mistakes.
              </p>
              <span className="school">More Vang</span>
            </div>
            <div className="resume-item mb-4">
              <span className="date"> January 2022 - February 2024 </span>
              <h3 className='highlight-head'>API Design and Development</h3>
              <p className='highlight-body'>
                Updated, refactored, and maintained a complex REST API system with a 
                set of request/response conditions coined as the "rules-engine". This 
                API gateway would receive tens of thousands of unique requests each 
                day and each request would be provided a custom generated response.
              </p>
              <span className="school">More Vang</span>
            </div>
            <div className="resume-item mb-4">
              <span className="date"> May 2018 - December 2018 </span>
              <h3 className='highlight-head'>Software Quality Assurance Engineering</h3>
              <p className='highlight-body'>
                Created and implemented hundreds of tests for one of Gimmal's 
                information governance tool. This included manual GUI, automated GUI, 
                and API test that all together caught hundreds of bugs and memory leaks. 
                In addition, I created, from scratch, a SharePoint database seeding 
                program that allowed for the mocking of millions of customizable files 
                quickly using .NET parallel processing. In the end, these efforts 
                resulted in high test coverage, increased software security, and full 
                regression/smoke testing.
              </p>
              <span className="school">Gimmal</span>
            </div>
          </div>
        </div>
      </section>
    )
  }
}
