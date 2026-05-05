import { describe, it, expect } from 'vitest'
import calculateSeverance from './severanceCalculator'
import type { ISeveranceInput } from './severanceCalculator'
import { TerminationType } from '../../../enums/TerminationType'
import { NoticeType } from '../../../enums/NoticeType'

const baseInput: ISeveranceInput = {
  salary: 2000,
  entryDate: new Date('2022-01-01'),
  exitDate: new Date('2023-12-20'),
  terminationType: TerminationType.NoCause,
  noticeType: NoticeType.Indemnified,
  hasVacationDue: true,
}

describe('calculateSeverance', () => {

  it('should calculate severance correctly for no_cause + indemnified', () => {
    const result = calculateSeverance(baseInput)

    expect(result.noticePay).toBe(2000)
    expect(result.fgtsFine).toBeGreaterThan(0)
    expect(result.unemploymentInsurance.hasRight).toBe(true)
  })

  it('should calculate salary balance based on worked days', () => {
    const result = calculateSeverance(baseInput)

    expect(result.salaryBalance).toBeGreaterThan(0)
  })

  it('should include vacation due when hasVacationDue is true', () => {
    const result = calculateSeverance(baseInput)

    expect(result.vacationDue).toBeGreaterThan(0)
  })

  it('should not include vacation due when hasVacationDue is false', () => {
    const input: ISeveranceInput = {
      ...baseInput,
      hasVacationDue: false,
    }

    const result = calculateSeverance(input)

    expect(result.vacationDue).toBe(0)
  })

  it('should remove benefits on just cause', () => {
    const input: ISeveranceInput = {
      ...baseInput,
      terminationType: TerminationType.JustCause,
    }

    const result = calculateSeverance(input)

    expect(result.noticePay).toBe(0)
    expect(result.vacationProportional).toBe(0)
    expect(result.thirteenth).toBe(0)
    expect(result.fgtsFine).toBe(0)
  })

  it('should apply 20% FGTS fine on agreement', () => {
    const input: ISeveranceInput = {
      ...baseInput,
      terminationType: TerminationType.Agreement,
    }

    const result = calculateSeverance(input)

    expect(result.fgtsFine).toBeGreaterThan(0)
    expect(result.noticePay).toBe(1000) // metade do salário
  })

  it('should not give FGTS fine on resignation', () => {
    const input: ISeveranceInput = {
      ...baseInput,
      terminationType: TerminationType.Resignation,
    }

    const result = calculateSeverance(input)

    expect(result.fgtsFine).toBe(0)
  })

  it('should not give unemployment insurance for resignation', () => {
    const input: ISeveranceInput = {
      ...baseInput,
      terminationType: TerminationType.Resignation,
    }

    const result = calculateSeverance(input)

    expect(result.unemploymentInsurance.hasRight).toBe(false)
  })

  it('should calculate FGTS based on salary and months worked', () => {
    const result = calculateSeverance(baseInput)

    expect(result.fgts).toBeGreaterThan(0)
  })

})