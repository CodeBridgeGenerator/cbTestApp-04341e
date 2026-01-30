import React from "react";
import { render, screen } from "@testing-library/react";

import BooleanDatesEditDialogComponent from "../BooleanDatesEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders booleanDates edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <BooleanDatesEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("booleanDates-edit-dialog-component")).toBeInTheDocument();
});
