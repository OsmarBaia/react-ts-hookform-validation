import {ButtonContainer} from './styles.ts'
import type {ButtonProps} from '../../types/types.ts'

export default function Button({ 
  text,
  disabled = false,
  onClick 
}: ButtonProps) {
  return (
      <ButtonContainer 
        className={""}
        onClick={onClick}
        disabled={disabled}
      >
        {text}
      </ButtonContainer>
  )
}
