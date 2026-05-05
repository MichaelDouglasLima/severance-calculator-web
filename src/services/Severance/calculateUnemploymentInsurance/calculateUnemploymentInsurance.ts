import type { TerminationType } from '../../../enums/TerminationType'

export interface ICalculateUnemploymentInsuranceResponse {
  hasRight: boolean
  installments: number
  installmentValue: number
}

function calculateUnemploymentInsurance(
  terminationType: TerminationType,
  monthsWorked: number,
  salaryValue: number
): ICalculateUnemploymentInsuranceResponse {
  if (terminationType !== 'no_cause' || monthsWorked < 12) {
    return {
      hasRight: false,
      installments: 0,
      installmentValue: 0
    }
  }

  let installments = 0

  if (monthsWorked <= 23) {
    installments = 4
  } else {
    installments = 5
  }

  const installmentValue = salaryValue * 0.8

  return {
    hasRight: true,
    installments,
    installmentValue
  }
}

export default calculateUnemploymentInsurance