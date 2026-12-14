// React
import { ReactNode, useState } from "react";
// Libs
import { Checkbox, text, theme, Typography, useMediaQuery } from "bp-kit";
// Local
import { LessonProgressPill } from "../../../../shared/components/LessonProgressPill";
import {
  List,
  ListChevron,
  ListGrow,
  ListHeader,
  ListItem,
  ListItemRow,
  ListSlot,
  ListStatusCell,
} from "../../../../shared/components/List";
import { NameWithAvatar } from "../../../../shared/components/NameWithAvatar";
import { StatusPill } from "../../../../shared/components/StatusPill";
import { classProgressStatus } from "../../../../shared/domain/classProgress";
import { currentLesson } from "../../../../shared/domain/cohortSchedule";
import { currentHour, formatDate, todayKey } from "../../../../shared/domain/dates";
import { EnrollmentRow, Lesson } from "../../model/types";
import { LessonTab, LessonTabs, StudentText } from "../../styles/LessonAttendanceList";

const PROGRESS_COLUMN_WIDTH = 120;

interface ILessonAttendanceListProps {
  lessons: Lesson[];
  rows: EnrollmentRow[];
  onToggle: (enrollmentId: string, lessonId: string, attended: boolean) => void;
  onOpen: (personId: string) => void;
  summary: ReactNode;
  empty: ReactNode;
}

export function LessonAttendanceList({
  lessons,
  rows,
  onToggle,
  onOpen,
  summary,
  empty,
}: ILessonAttendanceListProps) {
  const [lessonId, setLessonId] = useState(
    () => currentLesson(lessons, todayKey())?.id,
  );

  const progressColumn = useMediaQuery(theme.media.aboveTablet);
  const today = todayKey();
  const lesson = lessons.find((l) => l.id === lessonId) ?? lessons[0];
  if (!lesson) return null;

  const lastLesson = lessons.reduce((last, l) => (l.date > last.date ? l : last));

  const progressPill = (row: EnrollmentRow) => (
    <LessonProgressPill attended={row.attendedCount} total={lessons.length}>
      {row.attendedCount} de {lessons.length} aulas
    </LessonProgressPill>
  );

  return (
    <>
      <LessonTabs role="tablist" aria-label="Aula">
        {lessons.map((l) => (
          <LessonTab
            key={l.id}
            type="button"
            role="tab"
            aria-selected={l.id === lesson.id}
            $selected={l.id === lesson.id}
            onClick={() => setLessonId(l.id)}
          >
            <Typography type="h6" as="span">
              Aula {l.number}
            </Typography>
            <Typography type="caption" as="span">
              {l.date === today ? "Hoje" : formatDate(l.date).slice(0, 5)}
            </Typography>
          </LessonTab>
        ))}
      </LessonTabs>

      {summary}

      {rows.length === 0 && empty}

      {rows.length > 0 && (
        <List>
          <ListHeader aria-hidden="true">
            <ListSlot $width={20} />
            <ListGrow>{text.fields.name}</ListGrow>
            {progressColumn && (
              <ListSlot $width={PROGRESS_COLUMN_WIDTH}>Presenças</ListSlot>
            )}
            <ListStatusCell>Situação</ListStatusCell>
            <ListSlot $width={16} />
          </ListHeader>
          {rows.map((row) => {
            const checked = !!row.attendanceByLesson[lesson.id]?.attended;
            return (
              <ListItem key={row.id}>
                <ListItemRow>
                  <Checkbox
                    aria-label={`Presença de ${row.person.name} na aula ${lesson.number}`}
                    checked={checked}
                    onChange={(e) =>
                      onToggle(row.id, lesson.id, e.target.checked)
                    }
                  />
                  <StudentText
                    type="button"
                    onClick={() => onOpen(row.person.id)}
                  >
                    <NameWithAvatar
                      name={row.person.name}
                      hideAvatarBelowTablet
                    >
                      {!progressColumn && progressPill(row)}
                    </NameWithAvatar>
                  </StudentText>
                  {progressColumn && (
                    <ListSlot $width={PROGRESS_COLUMN_WIDTH}>
                      {progressPill(row)}
                    </ListSlot>
                  )}
                  <ListStatusCell>
                    <StatusPill
                      person={{
                        ...row.person,
                        class_progress: classProgressStatus({
                          status: row.person.status,
                          attendedCount: row.attendedCount,
                          lessonDates: lessons.map((l) => l.date),
                          formFilled: row.formFilled,
                          attendedLastLesson: !!row.attendanceByLesson[lastLesson.id]?.attended,
                          today,
                          hour: currentHour(),
                        }),
                      }}
                      compact
                    />
                  </ListStatusCell>
                  <ListChevron
                    label={`Abrir perfil de ${row.person.name}`}
                    onClick={() => onOpen(row.person.id)}
                  />
                </ListItemRow>
              </ListItem>
            );
          })}
        </List>
      )}
    </>
  );
}
