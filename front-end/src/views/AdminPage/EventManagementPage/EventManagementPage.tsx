import { Card, CardBody, CardHeader, Col, Container, Row } from "react-bootstrap";
import { BackButton } from "../../../components/BackButton";
import { Header } from "../../../components/Header";
import styles from './EventManagement.module.css'
import { Edit, People, Trash } from "iconsax-reactjs";

import { RedButton } from "../../../components/RedButton";
import { useState } from "react";

export const EventManagement = () => {

    const _eventCategories = [
        'Academic Events',
        'Socio-Cultural Events',
        'Sport Events',
        'Hiyas ng NDDU'
    ]

    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState('');

    return (
        <>
            <Header>
                <BackButton/>
            </Header>

            <div className="d-flex w-100 flex-column align-items-center">
                <div className="w-100 d-flex justify-content-center">
                    <h1 className='my-5 bold'>Event Management</h1>
                </div>
                <Container>
                    <Row>
                        <Col className='h-100'>
                            <Card>
                                <CardBody className='px-4 py-0'>
                                    <div className="d-flex flex-row w-100">
                                        <div className="d-flex w-50">
                                            <People size="32" color="#000" className='me-3 my-4'/>
                                            <h4 className='my-4'>Listed Events (2)</h4>
                                        </div>
                                        <div className="d-flex w-50 align-items-center justify-content-end">
                                            <div className="d-flex h-50">
                                                <RedButton className="px-4">+ Add Event</RedButton>
                                            </div>
                                        </div>
                                    </div>
                                   
                                    {/** Event Type  goes in here **/}
                                    <div className={`${styles['event-type']} d-flex w-100 align-items-center`}>
                                        {_eventCategories.map((eventCategory)=>{
                                            return (
                                                <>
                                                    <div className={`${styles['event-category']} d-flex w-100 align-items-center justify-content-center ${(selectedEvent == eventCategory ? styles['event-category-selected'] : '')}`} onClick={()=>{setSelectedEvent(eventCategory)}}>
                                                        <h6 className="m-1">{eventCategory}</h6>
                                                    </div>
                                                </>
                                            )
                                        })}
                                    </div>

                                    <div className={`${styles['event-container']} d-flex my-4 flex-column`}>
                                        
                                        <div className={`d-flex w-100  ${styles['event']} my-2`}>
                                            <Card className="d-flex w-100 " style={{borderRadius: '16px'}}>
                                                <CardHeader style={{borderBottom: 'none'}}>
                                                    <div className="d-flex justify-content-between p-2 pb-0" style={{borderRadius: '16px'}}>
                                                        <h6>Dramatric Skit</h6>
                                                        <div className="d-flex">
                                                            <Card className='p-1 mx-1' onClick={()=>{}}>
                                                                <Edit size="16" color="#000"/>
                                                            </Card>
                                                            <Card className='p-1 mx-1' onClick={()=>{}}>
                                                                <Trash size="16" color="#A7080A"/>
                                                            </Card>
                                                        </div>
                                                    </div>

                                                    <div className="d-flex w-100"> {/** Criterias **/}
                                                        {/* Samples For Criteria*/}
                                                        <div className={`${styles['event-criteria']} px-2 w-100`}> {/** This is a critera **/}
                                                            <div className={styles['event-criteria-name']}>
                                                                <p className="my-1">Dramatic Value</p>
                                                            </div>
                                                            <div className={styles['event-criteria-percentage']}>
                                                                <h6 className="m-0">35%</h6>
                                                            </div>
                                                            
                                                        </div>
                                                        <div className={`${styles['event-criteria']} px-2 w-100`}> {/** This is a critera **/}
                                                            <div className={styles['event-criteria-name']}>
                                                                <p className="my-1">Dramatic Value</p>
                                                            </div>
                                                            <div className={styles['event-criteria-percentage']}>
                                                                <h6 className="m-0">35%</h6>
                                                            </div>
                                                            
                                                        </div>
                                                        <div className={`${styles['event-criteria']} px-2 w-100`}> {/** This is a critera **/}
                                                            <div className={styles['event-criteria-name']}>
                                                                <p className="my-1">Dramatic Value</p>
                                                            </div>
                                                            <div className={styles['event-criteria-percentage']}>
                                                                <h6 className="m-0">35%</h6>
                                                            </div>
                                                            
                                                        </div>
                                                        
                                                    </div>
                                                </CardHeader>

                                            </Card>
                                        </div>

                                        <div className={`d-flex w-100  ${styles['event']} my-2`}>
                                            <Card className="d-flex w-100 " style={{borderRadius: '16px'}}>
                                                <CardHeader style={{borderBottom: 'none'}}>
                                                    <div className="d-flex justify-content-between p-2 pb-0" style={{borderRadius: '16px'}}>
                                                        <h6>Campus Patrol</h6>
                                                        <div className="d-flex">
                                                            <Card className='p-1 mx-1' onClick={()=>{}}>
                                                                <Edit size="16" color="#000"/>
                                                            </Card>
                                                            <Card className='p-1 mx-1' onClick={()=>{}}>
                                                                <Trash size="16" color="#A7080A"/>
                                                            </Card>
                                                        </div>
                                                    </div>

                                                    <div className="d-flex w-100"> {/** Criterias **/}
                                                        {/* Samples For Criteria*/}
                                                        <div className={`${styles['event-criteria']} px-2 w-100`}> {/** This is a critera **/}
                                                            <div className={styles['event-criteria-name']}>
                                                                <p className="my-1">Delivery & Coordination</p>
                                                            </div>
                                                            <div className={styles['event-criteria-percentage']}>
                                                                <h6 className="m-0">40%</h6>
                                                            </div>
                                                            
                                                        </div>
                                                        
                                                        <div className={`${styles['event-criteria']} px-2 w-100`}> {/** This is a critera **/}
                                                            <div className={styles['event-criteria-name']}>
                                                                <p className="my-1">Delivery & Coordination</p>
                                                            </div>
                                                            <div className={styles['event-criteria-percentage']}>
                                                                <h6 className="m-0">40%</h6>
                                                            </div>
                                                            
                                                        </div>

                                                        <div className={`${styles['event-criteria']} px-2 w-100`}> {/** This is a critera **/}
                                                            <div className={styles['event-criteria-name']}>
                                                                <p className="my-1">Delivery & Coordination</p>
                                                            </div>
                                                            <div className={styles['event-criteria-percentage']}>
                                                                <h6 className="m-0">20%</h6>
                                                            </div>
                                                            
                                                        </div>
                                                        
                                                    </div>
                                                </CardHeader>

                                            </Card>
                                        </div>

                                        
                                    </div>
                                </CardBody>
                            </Card>
                        </Col>
                        
                    </Row>
                </Container>
            </div>
        </>
    );
}