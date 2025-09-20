
import { AlertError, AlertInfo, AlertSuccess, AlertWarming } from "@/components/alert";


const TestAlert = () => {
  return (
    <div className="m-10">
      <AlertInfo title="Alert Info" type="info">
        This is a test alert type Info
      </AlertInfo>

      <AlertSuccess title="Alert Success" type="success">
        This is a test alert type Success
      </AlertSuccess>

      <AlertWarming title="Alert Warming" type="warning">
        This is a test alert type Warming
      </AlertWarming>
      <AlertError title="Alert Error" type="error">
        This is a test alert type ERROR
      </AlertError>
    </div>
  )
}


export default TestAlert;