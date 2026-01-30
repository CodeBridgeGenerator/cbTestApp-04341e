import React from "react";
import { render, screen } from "@testing-library/react";

import ObjectidJsonsEditDialogComponent from "../ObjectidJsonsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders objectidJsons edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ObjectidJsonsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("objectidJsons-edit-dialog-component")).toBeInTheDocument();
});
