import { useState } from 'react'

interface IInputMoneyProps {
  onValueChange: (value: string) => void
  required?: boolean
}

function InputMoney({ onValueChange, required = false}: IInputMoneyProps) {
  const [salary, setSalary] = useState<string>('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '')
    const formatted = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(Number(rawValue) / 100)
    setSalary(formatted)
    onValueChange(formatted)
  }

  return (
    <input
      type='text'
      value={salary}
      onChange={handleChange}
      placeholder='R$ 0,00'
      required={required}
    />
  )
}

export default InputMoney
