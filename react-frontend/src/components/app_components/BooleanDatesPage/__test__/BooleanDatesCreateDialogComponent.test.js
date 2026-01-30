import React from "react";
import { render, screen } from "@testing-library/react";

import BooleanDatesCreateDialogComponent from "../BooleanDatesCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders booleanDates create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <BooleanDatesCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("booleanDates-create-dialog-component")).toBeInTheDocument();
});
