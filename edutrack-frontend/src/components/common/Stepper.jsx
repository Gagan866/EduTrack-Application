import PropTypes from 'prop-types'
import '../../styles/components/stepper.css'

function Stepper({ steps, currentStep }) {
  return (
    <div className="stepper-shell" aria-label="Form progress">
      {steps.map((step, index) => {
        const isActive = index === currentStep
        const isComplete = index < currentStep
        return (
          <div key={step} className="stepper-step">
            <div
              className={`stepper-indicator ${isActive ? 'stepper-indicator-active' : ''} ${isComplete ? 'stepper-indicator-complete' : ''}`}
            >
              <span>{index + 1}</span>
            </div>
            <div className="stepper-label">{step}</div>
          </div>
        )
      })}
    </div>
  )
}

Stepper.propTypes = {
  steps: PropTypes.arrayOf(PropTypes.string).isRequired,
  currentStep: PropTypes.number.isRequired,
}

export default Stepper
