import PropTypes from 'prop-types'
import '../../styles/components/button.css'

function Button({ children, variant = 'primary', type = 'button', fullWidth = false, ...props }) {
  const className = `ui-button ui-button-${variant} ${fullWidth ? 'ui-button-block' : ''}`
  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  )
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'ghost', 'danger', 'neutral']),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  fullWidth: PropTypes.bool,
}

export default Button
