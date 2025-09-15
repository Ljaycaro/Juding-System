import RedButton from "../../../components/RedButton"
import React, { useState, ChangeEvent } from "react";
import { Modal, Button, Form, Row, Col,  Dropdown, DropdownButton } from "react-bootstrap";

type Criteria  = {
    criteria: string;
    percentage: number;
    description: string;
}

type AddEventOverlayProp = {
    show: boolean;
    handleClose: () => void;
    onSave: (event: {eventName: string; eventType: string; eventLevel: string; criteria: Criteria[]}) => void;

}

function AddNewEventOverlay({show, handClose, onSave}: AddEventOverlayProp){
    const [eventName, setEventName] = useState("");
    const [eventType, setEventType] = useState("");
    const [eventLevel, setEventLevel] = useState("");
    const [criteriaList, setCriteriaList] = useState<Criteria[]>([{criteria: "", percentage: 0, description: ""}]);

    const addCriteria = () => {
        setCriteriaList([...criteriaList, {criteria: "", percentage: 0, description: ""}

        ]);
    };

    const removeCriteria = (index: number) => {
        setCriteriaList(criteriaList.filter((_, i) => i !== index));

    }


    const handleChange = (
        index: number;
        field: keyof criteriaList;
    )
}