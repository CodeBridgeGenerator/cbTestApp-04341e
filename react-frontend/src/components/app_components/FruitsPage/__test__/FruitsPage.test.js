import React from "react";
import { render, screen } from "@testing-library/react";

import FruitsPage from "../FruitsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders fruits page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <FruitsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("fruits-datatable")).toBeInTheDocument();
    expect(screen.getByRole("fruits-add-button")).toBeInTheDocument();
});
