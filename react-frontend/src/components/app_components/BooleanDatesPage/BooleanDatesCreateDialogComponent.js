import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { InputSwitch } from "primereact/inputswitch";
import { Calendar } from "primereact/calendar";


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const BooleanDatesCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    

    useEffect(() => {
        let init  = {text: false,tick: false,checkBox: false,switch: false};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
        
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            text: _entity?.text || false,tick: _entity?.tick || false,checkBox: _entity?.checkBox || false,switch: _entity?.switch || false,dateText: _entity?.dateText,calendar: _entity?.calendar,dateTime12Hrs: _entity?.dateTime12Hrs,range: _entity?.range,multiple: _entity?.multiple,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("booleanDates").create(_data);
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Boolean Dates created successfully" });
        props.onCreateResult(result);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Boolean Dates" });
        }
        setLoading(false);
    };

    

    

    

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    

    return (
        <Dialog header="Create Boolean Dates" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="booleanDates-create-dialog-component">
            <div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="text">Text:</label>
                <Checkbox id="text" className="ml-3" checked={_entity?.text} onChange={(e) => setValByKey("text", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["text"]) ? (
              <p className="m-0" key="error-text">
                {error["text"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="tick">Tick:</label>
                <Checkbox id="tick" className="ml-3" checked={_entity?.tick} onChange={(e) => setValByKey("tick", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["tick"]) ? (
              <p className="m-0" key="error-tick">
                {error["tick"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="checkBox">Check Box:</label>
                <Checkbox id="checkBox" className="ml-3" checked={_entity?.checkBox} onChange={ (e) => setValByKey("checkBox", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["checkBox"]) ? (
              <p className="m-0" key="error-checkBox">
                {error["checkBox"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="switch">Switch:</label>
                <InputSwitch id="switch" className="ml-3" checked={_entity?.switch} onChange={ (e) => setValByKey("switch", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["switch"]) ? (
              <p className="m-0" key="error-switch">
                {error["switch"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="dateText">Date Text:</label>
                <Calendar id="dateText" value={_entity?.dateText ? new Date(_entity?.dateText) : null} onChange={ (e) => setValByKey("dateText", e.value)} showTime hourFormat="12"  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["dateText"]) ? (
              <p className="m-0" key="error-dateText">
                {error["dateText"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="calendar">Calendar:</label>
                <Calendar id="calendar"  value={_entity?.calendar ? new Date(_entity?.calendar) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("calendar", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["calendar"]) ? (
              <p className="m-0" key="error-calendar">
                {error["calendar"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="dateTime12Hrs">Date Time 12 Hrs:</label>
                <Calendar id="dateTime12Hrs" value={_entity?.dateTime12Hrs ? new Date(_entity?.dateTime12Hrs) : null} onChange={ (e) => setValByKey("dateTime12Hrs", e.value)} showTime hourFormat="12"  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["dateTime12Hrs"]) ? (
              <p className="m-0" key="error-dateTime12Hrs">
                {error["dateTime12Hrs"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="range">Range:</label>
                <Calendar id="range" value={_entity?.range?.map((d)=> new Date(d))} onChange={ (e) => setValByKey("range", e.value)} showIcon selectionMode="range"  readOnlyInput hideOnRangeSelection  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["range"]) ? (
              <p className="m-0" key="error-range">
                {error["range"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="multiple">Multiple:</label>
                <Calendar id="multiple" value={_entity?.multiple?.map((d)=> new Date(d))} onChange={ (e) => setValByKey("multiple", e.value)} showIcon selectionMode="multiple" readOnlyInput  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["multiple"]) ? (
              <p className="m-0" key="error-multiple">
                {error["multiple"]}
              </p>
            ) : null}
          </small>
            </div>
            <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(BooleanDatesCreateDialogComponent);
