// ONE pipeline, many environments: pick ENV when you click "Build with Parameters".
// Same Playwright scripts run against whichever URL is mapped below.
//
// >>> To add/change an environment, edit ONLY this map. <<<
// For practice all three point at the one real site. When you have real dev/stg/prod
// URLs, replace the values (e.g. 'https://stg.myapp.com').
def ENV_URLS = [
  dev : 'https://automate-manual.vercel.app',
  stg : 'https://automate-manual.vercel.app',
  prod: 'https://automate-manual.vercel.app',
]

pipeline {
  agent any
  parameters {
    choice(name: 'ENV',   choices: ['dev', 'stg', 'prod'],            description: 'Environment to test')
    choice(name: 'SUITE', choices: ['regression', 'smoke', 'all'],    description: 'Which tests to run')
  }
  environment { CI = 'true' }
  options { timestamps(); timeout(time: 20, unit: 'MINUTES') }

  stages {
    stage('Setup') {
      steps {
        script {
          env.BASE_URL = ENV_URLS[params.ENV]
          if (!env.BASE_URL) { error("No URL configured for ENV='${params.ENV}'") }
          // Shows e.g. "#7 stg | smoke" in the build list so runs are easy to tell apart.
          currentBuild.displayName = "#${env.BUILD_NUMBER} ${params.ENV} | ${params.SUITE}"
          currentBuild.description = "Env: ${params.ENV}  URL: ${env.BASE_URL}"
          echo "Running ${params.SUITE} tests against ${params.ENV}: ${env.BASE_URL}"
        }
      }
    }
    stage('Install')  { steps { bat 'npm ci' } }
    stage('Browsers') { steps { bat 'npx playwright install chromium' } }
    stage('Test') {
      steps {
        script {
          def grep = params.SUITE == 'all' ? '' : "--grep @${params.SUITE}"
          // A failing test must not stop the pipeline before reports are published.
          def rc = bat(returnStatus: true, script: "npx playwright test ${grep}")
          if (rc != 0) { unstable("Playwright reported failures (exit ${rc})") }
          // One-line result shown on the build page, e.g. 'passed=45 failed=1 ...'
          def out = bat(returnStdout: true, script: '@node scripts/summary.js').trim()
          env.RESULT_LINE = out.readLines().last()
          currentBuild.description = "Env: ${params.ENV} | ${env.BASE_URL}<br>Result: ${env.RESULT_LINE}"
          echo "RESULT [${params.ENV}] ${env.RESULT_LINE}"
        }
      }
    }
  }
  post {
    always {
      junit testResults: 'test-results/junit.xml', allowEmptyResults: true
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
      script {
        try {
          publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html', reportName: 'Playwright Report',
                               keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
        } catch (e) {
          echo 'HTML Publisher plugin not installed - download the report from the build artifacts instead.'
        }
      }
    }
  }
}
