pipeline {
  agent {
    // Official image has Node + browsers + OS deps preinstalled. Keep tag in sync with @playwright/test.
    docker { image 'mcr.microsoft.com/playwright:v1.66.0-noble'; args '--ipc=host' }
  }
  parameters {
    choice(name: 'SUITE', choices: ['regression', 'smoke', 'all'], description: 'Which tests to run')
    booleanParam(name: 'ALL_BROWSERS', defaultValue: false, description: 'Also run Firefox, WebKit and mobile Chrome')
    string(name: 'BASE_URL', defaultValue: 'https://automate-manual.vercel.app', description: 'Application under test')
  }
  environment { CI = 'true'; BASE_URL = "${params.BASE_URL}"; HOME = "${WORKSPACE}" }
  options { timestamps(); timeout(time: 20, unit: 'MINUTES'); buildDiscarder(logRotator(numToKeepStr: '20')) }

  stages {
    stage('Install')   { steps { sh 'npm ci' } }
    stage('Typecheck') { steps { sh 'npm run typecheck' } }
    stage('Test') {
      steps {
        script {
          def grep = params.SUITE == 'all' ? '' : "--grep @${params.SUITE}"
          env.ALL_BROWSERS = params.ALL_BROWSERS ? '1' : ''
          // Failing tests must not skip report publishing: mark UNSTABLE, publish in post{}.
          def rc = sh(returnStatus: true, script: "npx playwright test ${grep}")
          if (rc != 0) { unstable("Playwright reported failures (exit ${rc})") }
        }
      }
    }
  }
  post {
    always {
      junit testResults: 'test-results/junit.xml', allowEmptyResults: true
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**, allure-results/**', allowEmptyArchive: true
      // Needs "HTML Publisher" plugin. Jenkins CSP may blank the page: see README.
      publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html', reportName: 'Playwright Report',
                           keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
      // Needs "Allure Jenkins Plugin" + an Allure Commandline tool named 'allure' (Manage Jenkins > Tools).
      allure includeProperties: false, results: [[path: 'allure-results']]
    }
  }
}
