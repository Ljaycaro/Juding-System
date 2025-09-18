
import { CalendarAdd, People, Ranking } from "iconsax-reactjs";
import { Card } from "../../components/Card";
import { JudgeHeader } from "./JudgeHeader";
import styles from "./JudgePage.module.css";
import { RedButton } from "../../components/RedButton";
import { BorderedCard } from "../../components/BorderedCard";
import { EventStatus, EventStatusButton } from "../../components/EventStatusButton";

export const JudgePage = () => {
    return (
        <>
            <JudgeHeader/>
            <div className={styles.adminPage}>
                <h1 className="m-0">Intramurals 2025</h1>
                <p className={styles.sub_title}>Welcome, Ken!</p>
                
                <div className="px-3">
                    <div className="d-flex w-100">
                        <BorderedCard className="w-100 me-3 d-flex flex-row align-items-center p-3">
                            <People size="44" className="me-3" color="#A7080A"/>
                            <div className="d-flex align-items-start flex-column">
                                <h2 className="m-0">4</h2>
                                <p className={styles.card_subtext}>Total Teams</p>
                            </div>
                        </BorderedCard>
                        <BorderedCard className="w-100 ms-3 d-flex flex-row align-items-center p-3">
                            <Ranking size="44" className="me-3" color="#A7080A"/>
                            <div className="d-flex align-items-start flex-column">
                                <h2>4</h2>
                                <h6 className={styles.card_subtext}>Scored Events</h6>
                            </div>
                        </BorderedCard>
                    </div>
                    <div className="d-flex w-100 my-4">
                        <h5>Events to Judge</h5>
                    </div>

                    {/** Events to judge container **/}
                    <div className="d-flex w-100 flex-column">
                        <BorderedCard className="w-100  d-flex flex-row align-items-center justify-content-between p-3 mb-4">
                            <div className="d-flex flex-column">
                                <div className="d-flex">
                                    <h6 className="m-0">Vocal Solo</h6>
                                </div>
                                <div className="d-flex align-items-center">
                                    <CalendarAdd size="16" color="#AAA" className="me-2"/><p className={styles.card_subtext}>September 16,2025</p>
                                </div>
                            </div>
                            <div >
                                <EventStatusButton className="px-4 py-1" eventStatus={EventStatus.UPCOMING}>Judge</EventStatusButton>
                            </div>
                        </BorderedCard>

                        <BorderedCard className="w-100  d-flex flex-row align-items-center justify-content-between p-3 mb-4">
                            <div className="d-flex flex-column">
                                <div className="d-flex">
                                    <h6 className="m-0">Vocal Solo</h6>
                                </div>
                                <div className="d-flex align-items-center">
                                    <CalendarAdd size="16" color="#AAA" className="me-2"/><p className={styles.card_subtext}>September 16,2025</p>
                                </div>
                            </div>
                            <div >
                                <EventStatusButton className="px-4 py-1" eventStatus={EventStatus.DONE}>Judge</EventStatusButton>
                            </div>
                        </BorderedCard>

                        <BorderedCard className="w-100  d-flex flex-row align-items-center justify-content-between p-3 mb-4">
                            <div className="d-flex flex-column">
                                <div className="d-flex">
                                    <h6 className="m-0">Vocal Solo</h6>
                                </div>
                                <div className="d-flex align-items-center">
                                    <CalendarAdd size="16" color="#AAA" className="me-2"/><p className={styles.card_subtext}>September 16,2025</p>
                                </div>
                            </div>
                            <div >
                                <EventStatusButton className="px-4 py-1" eventStatus={EventStatus.ONGOING}>Judge</EventStatusButton>
                            </div>
                        </BorderedCard>
                    </div>
                </div>
            </div>
        </>
    );
}