import type { DateValue } from "@internationalized/date";
import { Calendar, DateField, DatePicker, Description, Label } from "@heroui/react";

import { getBirthDatePickerBounds } from "@/features/auth/register/date-of-birth";

type DateOfBirthPickerProps = {
  value: DateValue | null;
  onChange: (value: DateValue | null) => void;
};

export function DateOfBirthPicker({ value, onChange }: DateOfBirthPickerProps) {
  const { minValue, maxValue } = getBirthDatePickerBounds();

  return (
    <DatePicker
      className="w-full"
      granularity="day"
      maxValue={maxValue}
      minValue={minValue}
      name="date_of_birth"
      value={value}
      onChange={onChange}
    >
      <Label>Date of birth</Label>
      <Description>You need to be at least 13 years old to use ARHYTHM.</Description>
      <DateField.Group fullWidth>
        <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
        <DateField.Suffix>
          <DatePicker.Trigger>
            <DatePicker.TriggerIndicator />
          </DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <DatePicker.Popover>
        <Calendar aria-label="Date of birth">
          <Calendar.Header>
            <Calendar.YearPickerTrigger>
              <Calendar.YearPickerTriggerHeading />
              <Calendar.YearPickerTriggerIndicator />
            </Calendar.YearPickerTrigger>
            <Calendar.NavButton slot="previous" />
            <Calendar.NavButton slot="next" />
          </Calendar.Header>
          <Calendar.Grid>
            <Calendar.GridHeader>
              {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
            </Calendar.GridHeader>
            <Calendar.GridBody>{(date) => <Calendar.Cell date={date} />}</Calendar.GridBody>
          </Calendar.Grid>
          <Calendar.YearPickerGrid>
            <Calendar.YearPickerGridBody>
              {({ year }) => <Calendar.YearPickerCell year={year} />}
            </Calendar.YearPickerGridBody>
          </Calendar.YearPickerGrid>
        </Calendar>
      </DatePicker.Popover>
    </DatePicker>
  );
}