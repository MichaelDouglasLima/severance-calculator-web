import calculateMonthsWorked from "../calculateMonthsWorked/calculateMonthsWorked";
import calculateUnemploymentInsurance, {
  type ICalculateUnemploymentInsuranceResponse,
} from "../calculateUnemploymentInsurance/calculateUnemploymentInsurance";
import type { NoticeType } from "../../../enums/NoticeType";
import type { TerminationType } from "../../../enums/TerminationType";

export interface ISeveranceInput {
  salary: number;
  entryDate: Date;
  exitDate: Date;
  terminationType: TerminationType;
  noticeType: NoticeType;
  hasVacationDue: boolean;
}

export interface ICalculateSeveranceResponse {
  salaryBalance: number;
  noticePay: number;
  vacationDue: number;
  vacationProportional: number;
  thirteenth: number;
  fgts: number;
  fgtsFine: number;
  unemploymentInsurance: ICalculateUnemploymentInsuranceResponse;
}

function calculateSeverance(
  input: ISeveranceInput,
): ICalculateSeveranceResponse {
  const {
    salary,
    entryDate,
    exitDate,
    terminationType,
    noticeType,
    hasVacationDue,
  } = input;

  const dailySalary = salary / 30;

  const workedDays = exitDate.getDate();
  const salaryBalance = dailySalary * workedDays;

  const monthsWorked = calculateMonthsWorked(entryDate, exitDate);

  let monthsInExitYear = exitDate.getMonth() + 1; // janeiro = 0 → +1
  if (exitDate.getDate() < 15) {
    monthsInExitYear -= 1; // regra dos 15 dias
  }
  monthsInExitYear = Math.max(monthsInExitYear, 0);

  let thirteenth = (monthsInExitYear / 12) * salary;

  const proportionalMonths = Math.min(monthsWorked % 12, 12);

  let vacationProportional = (proportionalMonths / 12) * salary * (1 + 1 / 3);

  const vacationDue = hasVacationDue ? salary + salary / 3 : 0;

  let noticePay = 0;

  const fgtsSalary = salary * 0.08 * monthsWorked;
  const fgtsThirteenth = thirteenth * 0.08;

  let fgts = fgtsSalary + fgtsThirteenth;

  let fgtsFine = 0;

  switch (terminationType) {
    case "no_cause":
      if (noticeType === "indemnified") {
        noticePay = salary;
        fgts += noticePay * 0.08;
      }
      fgtsFine = fgts * 0.4;
      break;

    case "resignation":
      noticePay = 0;
      fgtsFine = 0;
      break;

    case "agreement":
      noticePay = noticeType === "indemnified" ? salary / 2 : 0;
      fgtsFine = fgts * 0.2;
      break;

    case "just_cause":
      noticePay = 0;
      vacationProportional = 0;
      thirteenth = 0;
      fgtsFine = 0;
      break;

    default:
      break;
  }

  const unemploymentInsurance = calculateUnemploymentInsurance(
    terminationType,
    monthsWorked,
    salary,
  );

  return {
    salaryBalance,
    noticePay,
    vacationDue,
    vacationProportional,
    thirteenth,
    fgts,
    fgtsFine,
    unemploymentInsurance,
  };
}

export default calculateSeverance;
