import React from "react";
import { render, screen } from "@testing-library/react";

import ObjectidJsonsCreateDialogComponent from "../ObjectidJsonsCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders objectidJsons create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ObjectidJsonsCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("objectidJsons-create-dialog-component")).toBeInTheDocument();
});
