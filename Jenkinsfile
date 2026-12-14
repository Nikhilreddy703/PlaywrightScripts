// Beginner setup: Jenkins installed directly on Windows, with Node.js installed on the same machine.
// No Docker, no Allure. Reports = Playwright HTML report + JUnit test results.
pipeline {
  agent any
  parameters {
    choice(name: 'SUITE', choices: ['regression', 'smoke', 'all'], description: 'Which tests to run')
    choice(name: 'BASE_URL', choices: ['https://automate-manual.vercel.app','https://stg.automate-manual.vercel.app','https://prod.automate-manual.vercel.app'], description: 'Application under test')
  }
  environment { CI = 'true'; BASE_URL = "${params.BASE_URL}" }
  options { timestamps(); timeout(time: 20, unit: 'MINUTES') }

  stages {
    stage('Install')  { steps { bat 'npm ci' } }
    stage('Browsers') { steps { bat 'npx playwright install chromium' } }
    stage('Test') {
      steps {
        script {
          def grep = params.SUITE == 'all' ? '' : "--grep @${params.SUITE}"
          // A failing test must not stop the pipeline before reports are published.
          def rc = bat(returnStatus: true, script: "npx playwright test ${grep}")
          if (rc != 0) { unstable("Playwright reported failures (exit ${rc})") }
        }
      }
    }
  }
  post {
    always {
      junit testResults: 'test-results/junit.xml', allowEmptyResults: true
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
      // Optional: needs the "HTML Publisher" plugin. Without it, download the archived report instead.
      publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html', reportName: 'Playwright Report',
                           keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
    }
  }
}
