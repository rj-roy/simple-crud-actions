import Link from "next/link";
import { Button, Table } from "@heroui/react";
import { getUsers } from "../lib/data";
import CustomAlertDialog from "@/components/CustomAlertDialog";
import { deleteUser, createUserAction } from "@/app/lib/actions";
import CreateUser from "@/components/CreateUser";

const UsersPage = async () => {
    const users = await getUsers();

    return (
        <div>
            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Team members" className="min-w-150">
                        <Table.Header>
                            <Table.Column isRowHeader>Name</Table.Column>
                            <Table.Column>Role</Table.Column>
                            <Table.Column>Email</Table.Column>
                            <Table.Column>Actions</Table.Column>
                        </Table.Header>
                        <Table.Body>
                            {
                                users.map((us, i) => (
                                    <Table.Row key={i} className={'text-black'}>
                                        <Table.Cell>{us.name}</Table.Cell>
                                        <Table.Cell>{us.role}</Table.Cell>
                                        <Table.Cell>{us.email}</Table.Cell>
                                        <Table.Cell className={'flex gap-4'}>
                                            <Link href={`users/${us._id}`}>
                                                <Button>
                                                    Details
                                                </Button>
                                            </Link>
                                            <CustomAlertDialog users={us} deleteUser={deleteUser}/>
                                        </Table.Cell>
                                    </Table.Row>
                                ))
                            }
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
            <CreateUser createUserAction={createUserAction} />
        </div>
    );
};

export default UsersPage;