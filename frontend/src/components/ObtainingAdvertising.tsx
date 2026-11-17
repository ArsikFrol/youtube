import { LegalPage, Section } from "./UI/ForConsents";

export function ObtainingAdvertising() {
    return (
        <LegalPage title="Согласие на получение рекламы" updatedAt="12 ноября 2026">
            <Section title="1. Предмет согласия">
                <p>
                    Настоящим вы даёте согласие на получение рекламных и информационных
                    сообщений от Сервиса YouTube по сетям электросвязи: email, SMS,
                    push-уведомления.
                </p>
            </Section>

            <Section title="2. Какие сообщения вы будете получать">
                <ul className="list-disc pl-[20px] flex flex-col gap-y-[5px]">
                    <li>Новости Сервиса и обновления</li>
                    <li>Персональные рекомендации видео</li>
                    <li>Специальные предложения и акции</li>
                    <li>Опросы и приглашения к тестированию новых функций</li>
                </ul>
            </Section>

            <Section title="3. Как отписаться">
                <p>
                    Вы можете отозвать согласие в любой момент:
                </p>
                <ul className="list-disc pl-[20px] flex flex-col gap-y-[5px]">
                    <li>Нажав ссылку «Отписаться» в любом письме</li>
                    <li>В настройках аккаунта → раздел «Уведомления»</li>
                    <li>Написав в поддержку: <a href="mailto:support@example.com" className="underline ml-[5px]">support@example.com</a></li>
                </ul>
            </Section>

            <Section title="4. Срок действия согласия">
                <p>
                    Согласие действует до момента его отзыва. Отзыв согласия не влияет
                    на законность обработки, осуществлённой до момента отзыва.
                </p>
            </Section>

            <Section title="5. Контакты">
                <p>
                    По вопросам рекламных рассылок обращайтесь:
                    <a href="mailto:ads@example.com" className="underline ml-[5px]">
                        ads@example.com
                    </a>
                </p>
            </Section>
        </LegalPage>
    )
}