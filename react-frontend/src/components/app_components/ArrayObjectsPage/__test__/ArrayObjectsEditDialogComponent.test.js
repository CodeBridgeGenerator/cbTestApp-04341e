import React from "react";
import { render, screen } from "@testing-library/react";

import ArrayObjectsEditDialogComponent from "../ArrayObjectsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders arrayObjects edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ArrayObjectsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("arrayObjects-edit-dialog-component")).toBeInTheDocument();
});
