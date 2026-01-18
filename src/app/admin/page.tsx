"use client";

import Button from "@/components/atoms/Button";
import Input from "@/components/atoms/Input";
import { useState } from "react";

interface RequestItem {
  _id: string;
  requestorName: string;
  itemRequested: string;
  status: string;
}

/**
 * Legacy front-end code from Crisis Corner's previous admin page!
 */
export default function ItemRequestsPage() {
  const [item, setItem] = useState<string>("");
  const [itemList, setItemList] = useState<string[]>([]);
  const [requestorName, setRequestorName] = useState<string>("");
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [page, setPage] = useState<string>("1");

  async function createNewRequest(requestData: { requestorName: string; itemRequested: string }) {
  try {
    const response = await fetch('http://localhost:5005/api/request', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    if (!response.ok) {
      throw new Error('Failed to create request');
    }
    const newRequest = await response.json();
    setItemList((prevList) => [...prevList, newRequest.requestedItem]);
    setItem("");
    setRequestorName("");
  } catch (error) {
    console.error('Error creating request:', error);
  }
}

  async function fetchRequests(pageNum: number) {
    try {
      const response = await fetch(`http://localhost:5005/api/request?page=${pageNum}`);
      if (!response.ok) {
        throw new Error('Failed to fetch requests');
      }
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      const response = await fetch('http://localhost:5005/api/request', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status }),
      });
      if (!response.ok) {
        throw new Error('Failed to update status');
      }
      // Refresh the requests list
      fetchRequests(Number(page));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-8 flex flex-col items-center gap-6">
      <h2 className="font-bold">Approve Items</h2>

      <div className="flex flex-col w-full gap-4">
        <Input
          type="text"
          placeholder="Type the requestor name"
          value={requestorName}
          onChange={(e) => setRequestorName(e.target.value)}
          label="Requestor Name"
        />
        <Input
          type="text"
          placeholder="Type an item"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          label="Item"
        />
        <Button onClick={() => createNewRequest({ itemRequested: item, requestorName })}>Approve</Button>
      </div>

      <div className="flex flex-col w-full gap-4 mt-8">
        <h3 className="underline">View Requests</h3>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Page number"
            value={page}
            onChange={(e) => setPage(e.target.value)}
            label="Page"
          />
          <Button onClick={() => fetchRequests(Number(page))}>View Requests</Button>
        </div>
        <div className="flex flex-col gap-2">
          {requests.length > 0 ? (
            <ul className="list-disc pl-5 space-y-2">
              {requests.map((req, index) => (
                <li key={req._id || index} className="flex items-center justify-between">
                  <span>{req.requestorName} requested {req.itemRequested} (Status: {req.status})</span>
                  <div className="flex gap-2">
                    <Button onClick={() => updateStatus(req._id, 'PENDING')}>Pending</Button>
                    <Button onClick={() => updateStatus(req._id, 'APPROVED')}>Approve</Button>
                    <Button onClick={() => updateStatus(req._id, 'COMPLETED')}>Completed</Button>
                    <Button onClick={() => updateStatus(req._id, 'REJECTED')}>Reject</Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            "No requests found"
          )}
        </div>
      </div>
    </div>
  );
}