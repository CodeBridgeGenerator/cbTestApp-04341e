import React from "react";
import { render, screen } from "@testing-library/react";

import ObjectidJsonsPage from "../ObjectidJsonsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders objectidJsons page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ObjectidJsonsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("objectidJsons-datatable")).toBeInTheDocument();
    expect(screen.getByRole("objectidJsons-add-button")).toBeInTheDocument();
});
