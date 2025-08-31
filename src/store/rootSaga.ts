import { all, fork } from 'redux-saga/effects'
import { authSaga } from './sagas/authSaga'
import { plannersSaga } from './sagas/plannersSaga'
import { currentPlannerSaga } from './sagas/currentPlannerSaga'
import { categoriesSaga } from './sagas/categoriesSaga'
import { transactionsSaga } from './sagas/transactionsSaga'

export default function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(plannersSaga),
    fork(currentPlannerSaga),
    fork(categoriesSaga),
    fork(transactionsSaga)
  ])
}
