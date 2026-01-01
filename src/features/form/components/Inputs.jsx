import React from "react";

function Inputs({ data, register, errors }) {
  return (
    <>
      {data.map((item) => {
        const {
          label,
          type,
          id,
          className,
          placeholder,
          requiredText,
          options,
        } = item;

        let inputElement = null;
        if (type === "textarea") {
          inputElement = (
            <textarea
              id={id}
              className={className}
              placeholder={placeholder}
              {...register(id.replace("food", "").toLowerCase(), {
                required: requiredText,
              })}
            />
          );
        } else if (type === "select") {
          inputElement = (
            <select
              id={id}
              className={className}
              {...register(id.replace("food", "").toLowerCase(), {
                required: requiredText,
              })}
            >
              {options?.map((o) => (
                <option value={o.value}>
                  {o.text}
                </option>
              ))}
            </select>
          );
        } else {
          inputElement = (
            <input
              type={type}
              id={id}
              className={className}
              placeholder={placeholder}
              {...register(id.replace("food", "").toLowerCase(), {
                required: requiredText,
              })}
            />
          );
        }

        return (
          <div className="form-group">
            <label className="form-label">
              {label}
            </label>
            {inputElement}
              <p className="error">
              {errors[id.replace("food", "").toLowerCase()]?.message}
              </p>
            
          </div>
        );
      })}
    </>
  );
}

export default Inputs;
