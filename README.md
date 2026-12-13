# Формы в React с Formik + Yup и React Hook Form + Zod

В проекте две версии одной формы на Material UI. Маршрут `/formik` использует Formik и Yup, маршрут `/rhf` — React Hook Form (RHF) и Zod. В обеих формах есть зависимое поле отчества, список навыков, автосохранение черновика и полная очистка.

Для запуска нужен Node.js 22.22+ в ветке 22.x или Node.js 24+.

```bash
npm ci
npm run dev
```

## Значения полей и рендеры

| Пример в проекте | Как обновляется поле |
| --- | --- |
| [Formik, имя](src/4-features/Formik/ui/FirstName.tsx) | `useFormikContext()` даёт компоненту значения, ошибки и обработчики. `TextField` получает `value` из состояния Formik. При вводе Formik обновляет контекст, и компонент снова читает значение. |
| [Formik, фамилия](src/4-features/Formik/ui/LastName.tsx) | `FastField` передаёт полю его значение, обработчики и ошибки. Если меняется имя, а состояние фамилии прежнее, `FastField` может пропустить обновление поля. |
| [RHF, фамилия](src/4-features/RHF/ui/LastName.tsx) | `Controller` подписан на поле и передаёт `TextField` новое значение. Дочернее поле может обновиться без повторного вызова родительского `LastName`. |
| [RHF, имя](src/4-features/RHF/ui/FirstName.tsx) | `register` подключает события и передаёт `ref` в нативный input через `inputRef` у MUI. Значение хранит DOM. `useFormState` подписан на ошибки имени, поэтому React обновляет оформление и подсказку, когда меняется ошибка. |

В RHF можно сочетать `register` и `Controller` в одной форме: выбор зависит от API конкретного поля. Чем шире подписка, тем больше область возможного обновления. В нашем RHF-примере `AutoSave` читает всю форму через `useWatch()`, а корневой компонент читает `isValid` для кнопки отправки. Formik тоже позволяет ограничивать обновления независимых полей через `FastField`. [Подписки RHF](https://react-hook-form.com/advanced-usage/isolating-subscriptions), [Formik: FastField](https://formik.org/docs/api/fastfield)

Подсветка **Highlight updates when components render** в React DevTools видна при вводе без записи профиля. Запись Profiler позволяет различить рендер компонента поля, вложенного `Controller` и соседних компонентов. [React DevTools Profiler](https://react.dev/reference/react/Profiler)

## Валидация и динамические поля

В Formik схема Yup передаётся в `validationSchema`. Тип `FormValues` объявлен отдельно, а `yup.ObjectSchema<FormValues>` проверяет согласованность схемы с ним. В RHF схему подключает `zodResolver`, а `z.infer<typeof validationSchema>` выводит тип из самой схемы. Схема проверяет данные во время выполнения, TypeScript проверяет их использование в коде. [Formik: validationSchema](https://formik.org/docs/guides/validation#validationschema), [Zod: вывод типов](https://zod.dev/basics#inferring-types)

| Правило | Formik + Yup | RHF + Zod |
| --- | --- | --- |
| Отчество обязательно при включённом чекбоксе | `.when('isMiddleNameRequired', …)` на поле отчества. | `.refine()` на объекте читает оба поля, а `path: ['middleName']` направляет ошибку под отчество. |
| Навыки не повторяются | `.test()` на массиве объединяет ошибки отдельных строк в один `ValidationError`. | `.superRefine()` на массиве добавляет по ошибке на каждую повторную строку через `ctx.addIssue()`. |

Обе формы отклоняют строки из одних пробелов в обязательных полях. При поиске дублей `React` и ` react ` считаются одним навыком. Ошибка появляется под повторной строкой. Zod также убирает пробелы по краям строк в данных, которые `zodResolver` передаёт в `onSubmit`. Yup в этом примере обрезает пробелы при проверке, а Formik отправляет текст из состояния формы. Formik запускает проверку при вводе и потере фокуса, RHF настроен на `mode: 'onChange'`. [Схема Yup](src/4-features/Formik/model/validator.ts), [схема Zod](src/4-features/RHF/model/validator.ts)

В Formik строки навыков управляются через `FieldArray`, а локальные ключи вида `local:0` выдаёт счётчик. Такие ключи сохраняются в черновике, но удаляются при отправке. ID существующих записей сохраняются в запросе. В RHF `useFieldArray` выдаёт свой `field.id` для React-ключа. В обеих формах индекс задаёт текущий путь к значению, а стабильный ключ сохраняет идентичность строки после удаления соседних. [Модель Formik](src/4-features/Formik/model/values.ts), [список RHF](src/4-features/RHF/ui/Skills.tsx)

Кнопка «Очистить форму» вызывает `resetForm({ values })` в Formik и `reset(values)` в RHF. Обеим библиотекам передаются пустые значения. Черновики хранятся в `localStorage`, а очистка удаляет черновик текущей формы и отменяет отложенное автосохранение. Отправку имитирует локальный обработчик. [Formik](src/4-features/Formik/ui/index.tsx), [RHF](src/4-features/RHF/ui/index.tsx)

## Почему RHF + Zod часто выбирают для новых проектов

Это один из стандартных вариантов для React и TypeScript. В опросе State of React 2025 RHF занял первое место среди библиотек форм. Его использовали 1 964 из 2 643 ответивших на вопрос, Formik — 1 095. Участники могли выбрать несколько библиотек. Thoughtworks в 2025 году поместил RHF в категорию Adopt, а у shadcn/ui есть руководство по использованию RHF вместе с Zod. [State of React 2025](https://2025.stateofreact.com/en-US/libraries/component-libraries/), [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar/languages-and-frameworks/react-hook-form), [shadcn/ui](https://ui.shadcn.com/docs/forms/react-hook-form)

Практические причины видны в этом проекте. RHF позволяет хранить ввод в DOM там, где это удобно, и подписывать на значения или ошибки только нужные компоненты. Zod объединяет проверку, преобразование данных и вывод типов в одной схеме. `zodResolver` связывает эти части: его можно заменить другим адаптером, если проект уже использует Yup. Formik + Yup остаётся понятным вариантом, когда команде удобно работать с общим состоянием формы и в проекте уже есть схемы Yup. [Интеграции RHF](https://react-hook-form.com/integrations), [вывод типов в Zod](https://zod.dev/basics#inferring-types)
