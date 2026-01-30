import React from "react";
import { render, screen } from "@testing-library/react";

import ArrayObjectsCreateDialogComponent from "../ArrayObjectsCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders arrayObjects create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ArrayObjectsCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("arrayObjects-create-dialog-component")).toBeInTheDocument();
});
