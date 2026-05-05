import formatCurrency from '../../../../utils/formatCurrency'
import styles from './SeveranceResult.module.css'

export interface ISeveranceResult {
  salaryBalance: number
  noticePay: number
  vacationDue: number
  vacationProportional: number
  thirteenth: number

  // 🏦 FGTS
  fgts: number
  fgtsFine: number

  // 🏛️ seguro-desemprego
  unemploymentInsurance: {
    hasRight: boolean
    installments: number
    installmentValue: number
  }
}

function SeveranceResult(props: ISeveranceResult) {
  const {
    salaryBalance,
    noticePay,
    vacationDue,
    vacationProportional,
    thirteenth,
    fgts,
    fgtsFine,
    unemploymentInsurance
  } = props

  const severanceTotal =
    salaryBalance +
    noticePay +
    vacationDue +
    vacationProportional +
    thirteenth

  // 📊 cálculos derivados
  const fgtsTotal = fgts + fgtsFine

  const unemploymentTotal =
    unemploymentInsurance.installments *
    unemploymentInsurance.installmentValue

  const grandTotal =
    severanceTotal + fgtsTotal + unemploymentTotal

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Resultado da Simulação</h2>

      {/* 💰 VERBAS RESCISÓRIAS */}
      <h3 className={styles.sectionTitle}>Verbas rescisórias</h3>

      <div className={styles.list}>
        <div className={styles.item}>
          <span>Saldo de salário:</span>
          <strong>{formatCurrency(salaryBalance)}</strong>
        </div>

        <div className={styles.item}>
          <span>Aviso prévio:</span>
          {noticePay > 0 ? (
            <strong>{formatCurrency(noticePay)}</strong>
          ) : (
            <strong className={styles.hint}>Não aplicável</strong>
          )}
        </div>

        <div className={styles.item}>
          <span>Férias vencidas:</span>
          <strong>{formatCurrency(vacationDue)}</strong>
        </div>

        <div className={styles.item}>
          <span>Férias proporcionais:</span>
          <strong>{formatCurrency(vacationProportional)}</strong>
        </div>

        <div className={styles.item}>
          <span>13º proporcional:</span>
          <strong>{formatCurrency(thirteenth)}</strong>
        </div>

        <div className={styles.item}>
          <span>Rescisão total estimada:</span>
          <strong>{formatCurrency(severanceTotal)}</strong>
        </div>
      </div>

      <hr />

      {/* 🏦 FGTS */}
      <h3 className={styles.sectionTitle}>FGTS</h3>

      <div className={styles.list}>
        <div className={styles.item}>
          <span>FGTS acumulado:</span>
          <strong>{formatCurrency(fgts)}</strong>
        </div>

        <div className={styles.item}>
          <span>Multa do FGTS:</span>
          {fgtsFine > 0 ? (
            <strong>{formatCurrency(fgtsFine)}</strong>
          ) : (
            <strong className={styles.hint}>Não aplicável</strong>
          )}
        </div>

        <div className={styles.item}>
          <span>FGTS total estimado:</span>
          <strong>{formatCurrency(fgtsTotal)}</strong>
        </div>
      </div>

      <hr />

      {/* 🏛️ SEGURO-DESEMPREGO */}
      <h3 className={styles.sectionTitle}>Seguro-desemprego</h3>

      <div className={styles.list}>
        <div className={styles.item}>
          <span>Direito ao benefício:</span>
          <strong>
            {unemploymentInsurance.hasRight ? 'Sim' : 'Não'}
          </strong>
        </div>

        {unemploymentInsurance.hasRight ? (
          <>
            <div className={styles.item}>
              <span>Quantidade estimada de parcelas:</span>
              <strong>{unemploymentInsurance.installments}</strong>
            </div>

            <div className={styles.item}>
              <span>Valor por parcela:</span>
              <strong>
                {formatCurrency(unemploymentInsurance.installmentValue)}
              </strong>
            </div>

            <div className={styles.item}>
              <span>Seguro total estimado:</span>
              <strong>{formatCurrency(unemploymentTotal)}</strong>
            </div>

            <small className={styles.hint}>
              Benefício pago pelo governo ao longo do tempo, não incluso na rescisão
            </small>
          </>
        ) : (
          <small className={styles.hint}>
            Não atende aos critérios para o benefício
          </small>
        )}
      </div>

      <hr />

      {/* 💰 RESUMO FINANCEIRO */}
      <div className={styles.summary}>
        <h3 className={styles.sectionTitle}>Resumo financeiro</h3>

        <div className={styles.item}>
          <span>Rescisão (empresa):</span>
          <strong>{formatCurrency(severanceTotal)}</strong>
        </div>

        <div className={styles.item}>
          <span>FGTS disponível:</span>
          <strong>{formatCurrency(fgtsTotal)}</strong>
        </div>

        <div className={styles.item}>
          <span>Seguro-desemprego:</span>
          <strong>{formatCurrency(unemploymentTotal)}</strong>
        </div>

        <div className={styles.totalHighlight}>
          <span>Total geral estimado</span>
          <strong>{formatCurrency(grandTotal)}</strong>
        </div>

        <small className={styles.hint}>
          Os valores são estimativas baseadas nas informações fornecidas e podem variar conforme a legislação vigente, acordos coletivos e políticas da empresa. Não substituem o cálculo oficial da rescisão.
        </small>
      </div>
    </div>
  )
}

export default SeveranceResult