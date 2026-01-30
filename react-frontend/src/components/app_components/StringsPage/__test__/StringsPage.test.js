import React from "react";
import { render, screen } from "@testing-library/react";

import StringsPage from "../StringsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders strings page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <StringsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("strings-datatable")).toBeInTheDocument();
    expect(screen.getByRole("strings-add-button")).toBeInTheDocument();
});
