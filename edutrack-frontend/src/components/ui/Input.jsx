import PropTypes from 'prop-types'
import '../../styles/components/input.css'

function Input({ label, error, helper, lefticon, ...props }) {
  return (
    <label className="ui-input-field">
      <span className="ui-input-label">{label}</span>
      <div className={`ui-input-wrapper ${error ? 'ui-input-wrapper-error' : ''}`}>
        {lefticon && <span className="ui-input-icon">{lefticon}</span>}
        <input className={`ui-input ${lefticon ? 'ui-input-with-icon' : ''}`} {...props} />
      </div>
      {(error || helper) && <span className="ui-input-helper">{error || helper}</span>}
    </label>
  )
}

Input.propTypes = {
  label: PropTypes.string.isRequired,
  error: PropTypes.string,
  helper: PropTypes.string,
  lefticon: PropTypes.node,
}

export default Input
