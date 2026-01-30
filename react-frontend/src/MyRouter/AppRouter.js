import React from "react";
import { Route, Routes } from "react-router-dom";
import { connect } from "react-redux";
import ProtectedRoute from "./ProtectedRoute";

import SingleStringsPage from "../components/app_components/StringsPage/SingleStringsPage";
import StringProjectLayoutPage from "../components/app_components/StringsPage/StringProjectLayoutPage";
import SingleNumbersPage from "../components/app_components/NumbersPage/SingleNumbersPage";
import NumberProjectLayoutPage from "../components/app_components/NumbersPage/NumberProjectLayoutPage";
import SingleBooleanDatesPage from "../components/app_components/BooleanDatesPage/SingleBooleanDatesPage";
import BooleanDateProjectLayoutPage from "../components/app_components/BooleanDatesPage/BooleanDateProjectLayoutPage";
import SingleArrayObjectsPage from "../components/app_components/ArrayObjectsPage/SingleArrayObjectsPage";
import ArrayObjectProjectLayoutPage from "../components/app_components/ArrayObjectsPage/ArrayObjectProjectLayoutPage";
import SingleObjectidJsonsPage from "../components/app_components/ObjectidJsonsPage/SingleObjectidJsonsPage";
import ObjectidJsonProjectLayoutPage from "../components/app_components/ObjectidJsonsPage/ObjectidJsonProjectLayoutPage";
import SingleFruitsPage from "../components/app_components/FruitsPage/SingleFruitsPage";
import FruitProjectLayoutPage from "../components/app_components/FruitsPage/FruitProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
  return (
    <Routes>
      {/* ~cb-add-unprotected-route~ */}
      <Route element={<ProtectedRoute redirectPath={"/login"} />}>
        
<Route path="/strings/:singleStringsId" exact element={<SingleStringsPage />} />
<Route path="/strings" exact element={<StringProjectLayoutPage />} />
<Route path="/numbers/:singleNumbersId" exact element={<SingleNumbersPage />} />
<Route path="/numbers" exact element={<NumberProjectLayoutPage />} />
<Route path="/booleanDates/:singleBooleanDatesId" exact element={<SingleBooleanDatesPage />} />
<Route path="/booleanDates" exact element={<BooleanDateProjectLayoutPage />} />
<Route path="/arrayObjects/:singleArrayObjectsId" exact element={<SingleArrayObjectsPage />} />
<Route path="/arrayObjects" exact element={<ArrayObjectProjectLayoutPage />} />
<Route path="/objectidJsons/:singleObjectidJsonsId" exact element={<SingleObjectidJsonsPage />} />
<Route path="/objectidJsons" exact element={<ObjectidJsonProjectLayoutPage />} />
<Route path="/fruits/:singleFruitsId" exact element={<SingleFruitsPage />} />
<Route path="/fruits" exact element={<FruitProjectLayoutPage />} />
        {/* ~cb-add-protected-route~ */}
      </Route>
    </Routes>
  );
};

const mapState = (state) => {
  const { isLoggedIn } = state.auth;
  return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
  alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(AppRouter);
