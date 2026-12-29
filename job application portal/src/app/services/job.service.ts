import { Injectable } from '@angular/core';
import { Job } from '../models/job.model';

@Injectable({
  providedIn: 'root',
})
export class JobService {
  // Sample list of 8 available jobs
  private jobs: Job[] = [
    {
      id: 1,
      title: 'Angular Developer',
      company: 'TCS',
      location: 'Bengaluru, India',
      salary: '₹6,00,000 / year',
      type: 'Full-time',
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS', 'REST API'],
      description:
        'Join our frontend team to build clean, responsive web applications using Angular and TypeScript.',
      companyDetails:
        'Tata Consultancy Services (TCS) is a global IT services, consulting, and business solutions organization helping enterprises with digital transformation.',
      requirements: [
        'Bachelor degree in Computer Science, IT, or related field.',
        'Good understanding of Angular components, services, and routing.',
        'Working knowledge of TypeScript, HTML, and CSS.',
        'Basic understanding of REST APIs and Git.',
      ],
      responsibilities: [
        'Develop and maintain user-friendly Angular web pages.',
        'Collaborate with designers and backend developers.',
        'Write clean, reusable TypeScript and HTML code.',
        'Fix UI bugs and test features before release.',
      ],
      experience: '0 - 2 years',
      postedDate: '2026-12-20',
    },
    {
      id: 2,
      title: 'Python Developer',
      company: 'Infosys',
      location: 'Hyderabad, India',
      salary: '₹5,50,000 / year',
      type: 'Full-time',
      skills: ['Python', 'Django', 'SQL', 'REST API', 'Git'],
      description:
        'We are looking for a Python Developer to build backend services, automate tasks, and support web platforms.',
      companyDetails:
        'Infosys is a global leader in next-generation digital services and consulting with delivery centers across India and worldwide.',
      requirements: [
        'Strong basics in Python programming and OOP concepts.',
        'Familiarity with Django or Flask web frameworks.',
        'Basic knowledge of SQL databases.',
        'Good problem-solving and communication skills.',
      ],
      responsibilities: [
        'Write clean and efficient Python code for backend features.',
        'Build and maintain REST APIs.',
        'Work with databases to store and fetch application data.',
        'Participate in code reviews and debugging sessions.',
      ],
      experience: '0 - 2 years',
      postedDate: '2026-12-21',
    },
    {
      id: 3,
      title: 'Data Analyst',
      company: 'Wipro',
      location: 'Pune, India',
      salary: '₹5,00,000 / year',
      type: 'Full-time',
      skills: ['SQL', 'Excel', 'Python', 'Power BI', 'Statistics'],
      description:
        'Analyze business datasets, create clear reports, and help teams make informed decisions using data.',
      companyDetails:
        'Wipro is a leading technology services and consulting company focused on building innovative solutions for complex business needs.',
      requirements: [
        'Degree in Computer Science, Mathematics, Statistics, or related field.',
        'Good knowledge of SQL queries and Microsoft Excel.',
        'Familiarity with Power BI or Tableau is a plus.',
        'Strong analytical thinking and attention to detail.',
      ],
      responsibilities: [
        'Collect, clean, and organize datasets from multiple sources.',
        'Prepare weekly and monthly performance dashboards.',
        'Identify trends and patterns to support business teams.',
        'Present findings clearly to managers and stakeholders.',
      ],
      experience: '0 - 2 years',
      postedDate: '2026-12-22',
    },
    {
      id: 4,
      title: 'Java Developer',
      company: 'Cognizant',
      location: 'Chennai, India',
      salary: '₹6,20,000 / year',
      type: 'Full-time',
      skills: ['Java', 'Spring Boot', 'SQL', 'OOP', 'Maven'],
      description:
        'Build reliable backend applications using Core Java and Spring Boot in an agile software team.',
      companyDetails:
        'Cognizant helps modern businesses modernize technology, reimagine processes, and transform customer experiences worldwide.',
      requirements: [
        'Solid understanding of Core Java and Object-Oriented Programming.',
        'Basic knowledge of Spring Boot and RESTful services.',
        'Understanding of relational databases and SQL.',
        'Ability to work well in a team environment.',
      ],
      responsibilities: [
        'Develop backend modules using Java and Spring Boot.',
        'Write unit tests and troubleshoot software defects.',
        'Integrate backend APIs with frontend applications.',
        'Maintain clear technical documentation.',
      ],
      experience: '0 - 2 years',
      postedDate: '2026-12-23',
    },
    {
      id: 5,
      title: 'Software Engineer',
      company: 'Accenture',
      location: 'Bengaluru, India',
      salary: '₹6,50,000 / year',
      type: 'Full-time',
      skills: ['JavaScript', 'Java', 'SQL', 'HTML/CSS', 'Problem Solving'],
      description:
        'Work on end-to-end software development projects across web, cloud, and enterprise applications.',
      companyDetails:
        'Accenture is a global professional services company providing capabilities across digital, cloud, and security solutions.',
      requirements: [
        'B.E./B.Tech/MCA/B.Sc in Computer Science or related discipline.',
        'Good foundation in programming languages like Java or JavaScript.',
        'Understanding of software development lifecycle (SDLC).',
        'Willingness to learn new tools and technologies quickly.',
      ],
      responsibilities: [
        'Design, code, and test application features.',
        'Support deployment and maintenance of software systems.',
        'Collaborate with cross-functional teams to deliver projects on time.',
        'Follow coding standards and security best practices.',
      ],
      experience: '0 - 1 year',
      postedDate: '2026-12-24',
    },
    {
      id: 6,
      title: 'Machine Learning Intern',
      company: 'IBM',
      location: 'Mumbai, India',
      salary: '₹25,000 / month',
      type: 'Internship',
      skills: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'SQL'],
      description:
        'An exciting internship opportunity for students interested in machine learning, data preprocessing, and model evaluation.',
      companyDetails:
        'IBM is a global technology and innovation company known for enterprise software, cloud platforms, and artificial intelligence research.',
      requirements: [
        'Currently pursuing or recently completed a degree in CS, Data Science, or AI.',
        'Familiarity with Python libraries like NumPy, Pandas, and Scikit-learn.',
        'Basic understanding of supervised and unsupervised learning.',
        'Eagerness to learn and experiment with real datasets.',
      ],
      responsibilities: [
        'Assist with cleaning and preparing training datasets.',
        'Build and evaluate simple machine learning models.',
        'Document experiment results and share progress with mentors.',
        'Support data visualization tasks for project presentations.',
      ],
      experience: 'Fresher / Student',
      postedDate: '2026-12-25',
    },
    {
      id: 7,
      title: 'Web Developer',
      company: 'Tech Mahindra',
      location: 'Noida, India',
      salary: '₹4,80,000 / year',
      type: 'Full-time',
      skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Bootstrap'],
      description:
        'Create clean, mobile-friendly websites and interactive user interfaces for enterprise clients.',
      companyDetails:
        'Tech Mahindra offers innovative and customer-centric digital experiences for enterprises, associates, and society.',
      requirements: [
        'Good knowledge of HTML5, CSS3, and JavaScript.',
        'Understanding of responsive web design principles.',
        'Basic familiarity with Angular or React is an advantage.',
        'Good eye for clean and simple page layouts.',
      ],
      responsibilities: [
        'Convert design wireframes into responsive web pages.',
        'Ensure pages look good across desktop and mobile browsers.',
        'Optimize website loading speed and fix layout issues.',
        'Update existing web pages based on feedback.',
      ],
      experience: '0 - 2 years',
      postedDate: '2026-12-26',
    },
    {
      id: 8,
      title: 'SQL Developer',
      company: 'Capgemini',
      location: 'Gurugram, India',
      salary: '₹5,20,000 / year',
      type: 'Full-time',
      skills: ['SQL', 'MySQL', 'PostgreSQL', 'Database Design', 'Indexing'],
      description:
        'Manage databases, write optimized SQL queries, and support reporting systems for client applications.',
      companyDetails:
        'Capgemini is a global partner for digital and business transformation, helping organizations harness technology effectively.',
      requirements: [
        'Strong understanding of SQL queries, joins, and subqueries.',
        'Basic knowledge of database design and normalization.',
        'Familiarity with MySQL, PostgreSQL, or SQL Server.',
        'Good logical reasoning and debugging ability.',
      ],
      responsibilities: [
        'Write and optimize SQL queries and stored procedures.',
        'Create and maintain database tables and relationships.',
        'Monitor database performance and fix slow queries.',
        'Assist application teams with data migration and reporting.',
      ],
      experience: '0 - 2 years',
      postedDate: '2026-12-27',
    },
  ];

  // Return all available jobs
  getJobs(): Job[] {
    return this.jobs;
  }

  // Find a single job by its ID
  getJobById(id: number): Job | undefined {
    return this.jobs.find((job) => job.id === id);
  }

  // Return total number of jobs
  getTotalJobs(): number {
    return this.jobs.length;
  }
}
