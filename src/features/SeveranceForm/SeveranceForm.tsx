import React, { useState } from 'react'

import styles from './SeveranceForm.module.css'
import Modal from '../../components/Modal/Modal'
import InputMoney from '../../components/inputs/InputMoney/InputMoney'
import SeveranceResult from './components/SeveranceResult/SeveranceResult'
import calculateSeverance from '../../services/Severance/severanceCalculator/severanceCalculator'
import type { ISeveranceResult } from './components/SeveranceResult/SeveranceResult'
import { TerminationType } from '../../enums/TerminationType'
import { NoticeType } from '../../enums/NoticeType'

function SeveranceForm() {
  const [entryDate, setEntryDate] = useState<string>('')
  const [exitDate, setExitDate] = useState<string>('')
  const [terminationType, setTerminationType] = useState<TerminationType | string>('')
  const [salary, setSalary] = useState<string>('')
  const [noticeType, setNoticeType] = useState<NoticeType | string>('')
  const [hasVacationDue, setHasVacationDue] = useState<boolean>(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [result, setResult] = useState<ISeveranceResult | null>(null)

  const submit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault()

    const numericSalary = Number(
      salary.replace(/\D/g, '')
    ) / 100

    if (numericSalary <= 0) {
      alert('O salário deve ser maior que zero!')
      return
    }

    const entry = new Date(entryDate)
    const exit = new Date(exitDate)
    if (exit < entry) {
      alert("A data de saída não pode ser menor que a data de entrada.")
      return
    }

    const convertedTerminationType = Object.values(TerminationType).includes(terminationType as TerminationType)
      ? terminationType as TerminationType
      : null


    if (!convertedTerminationType) {
      alert('É necessário informar o tipo de desligamento!')
      return
    }

    const convertedNoticeType = Object.values(NoticeType).includes(noticeType as NoticeType)
      ? noticeType as NoticeType
      : null


    if(!convertedNoticeType) {
      alert('É necessário informar o tipo de aviso prévio!')
      return
    }

    const result = calculateSeverance({
      salary: numericSalary,
      entryDate: entry,
      exitDate: exit,
      terminationType: convertedTerminationType,
      noticeType: convertedNoticeType,
      hasVacationDue
    })

    setResult(result)
    setIsModalOpen(true)
  }

  return (
    <div className={styles.container}>

      <div className={styles.card}>
        <header>
          <h1 className={styles.title}>Calculadora de Rescisão</h1>
          <p className={styles.subtitle}>
            Simule seus direitos e benefícios de forma simples
          </p>
        </header>

        <form className={styles.form} onSubmit={submit}>
          <div className={styles.field}>
            <label htmlFor="inputEntryDate">Data de entrada na empresa:</label>
            <input
              id="inputEntryDate"
              type="date"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEntryDate(e.target.value)
              }
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="inputExitDate">Data de saída na empresa:</label>
            <input
              id="inputExitDate"
              type="date"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setExitDate(e.target.value)
              }
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="terminationType">Tipo de desligamento:</label>
            <select
              id="terminationType"
              value={terminationType}
              onChange={(e) => setTerminationType(e.target.value)}
              required
            >
              <option value="">Selecione...</option>
              <option value="no_cause">Sem justa causa</option>
              <option value="resignation">Pedido de demissão</option>
              <option value="agreement">Acordo</option>
              <option value="just_cause">Justa causa</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="inputSalary">Salário:</label>
            <InputMoney
              onValueChange={(value) => setSalary(value)}
              required={true}
            />
          </div>

          <div className={styles.field}>
            <label>Tipo de aviso prévio:</label>

            <div className={styles.radioGroup}>
              <label>
                <input type="radio" name="noticeType" value="indemnified" onChange={(e) => setNoticeType(e.target.value)} required />
                Indenizado
              </label>

              <label>
                <input type="radio" name="noticeType" value="worked" onChange={(e) => setNoticeType(e.target.value)} />
                Trabalhado
              </label>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="hasVacationDue"
                onChange={(e) => setHasVacationDue(e.target.checked)}
              />
              Possui férias vencidas?
            </label>
          </div>

          <button className={styles.buttonCalc} type="submit">
            Calcular
          </button>
        </form>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        {result && <SeveranceResult {...result} />}
      </Modal>

    </div>
  )
}

export default SeveranceForm
